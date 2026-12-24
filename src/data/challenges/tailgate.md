 # TAILGATE

**Category:** DFIR / Blue Team · **Difficulty:** Hard · **Download:** `TAILGATE_player.zip`

Customs manifests from Meridian Freight's Rotterdam branch keep turning up on a broker's leak channel. The branch reaches the internet through one small Linux VM, gw-edge-01. Its logs are clean, and the approved traffic accounting shows nothing unusual. The provider stopped the VM with a diagnostic interrupt and captured its memory. Find out what was hiding in the kernel, and how much left

You get the memory capture (no symbol table ships with it, you rebuild one from the image, step 0 below), the upstream router's NetFlow, a 40-minute mirror capture, and two short documents. each question states its own required answer format

1. Which eBPF program counts the stolen data as it leaves the gateway? Give its program tag. *(16 hex)*
2. When was that program loaded into the kernel? *(UTC, YYYYMMDDTHHMMSSZ)*
3. What 4-byte marker does that program look for in a packet? *(8 hex, wire order)*
4. Which address received the stolen data? *(IPv4)*
5. When did the first packet of stolen data leave the gateway? *(UTC, YYYYMMDDTHHMMSSZ)*
6. How many bytes of stolen data did the gateway send to that address? *(integer, whole Ethernet frames as captured, 802.1Q tag included, no FCS)*
7. The loader exits right after installing the covert hook, yet it keeps running. What bpffs pin keeps it attached? *(absolute bpffs path)*
8. The live ss listing is missing the implant's C2 socket, but it's still in the kernel's tables. Which eBPF program hides it? *(16 hex tag)*

as we saw in the scenario traffic and logs all clean and he captured mem but he didn't say its clean so we will start by it
when i open gw-edge-01.mem looks like random garbage if you open it in Notepad/a hex editor  so It's a byte-for-byte photo of the router's memory and we can't read it so we will use (Volatility)  so it can find and decode those structures 
but first, a catch: the download gives me the memory image with **no symbol table**, and Volatility is blind without one. so step 0 is to **build the symbols myself, out of the image**

why that is possible: this kernel (`6.8.12-edge`) was compiled with two things that are STILL sitting in the RAM dump, its own **kallsyms** (every `symbol name → address`) and its **BTF** (the layout of every kernel struct). i just turn those into Volatility's own format (an ISF):
1. carve a symbol-bearing kernel from the image with **vmlinux-to-elf** (its `kallsyms-finder` reads the in-memory kallsyms)
2. turn the kernel's **BTF** into a Volatility symbol file (ISF)
3. that folder becomes my `$sym` from here on

> [!note]- if u need more explain
> the challenge ships no `symbols/` folder on purpose, you rebuild it from the dump
> kallsyms-finder → reconstructs the kernel's symbol addresses out of the image
> BTF → the struct layouts, turned into Volatility's JSON "map"
> the result is an ISF built FROM the memory, not downloaded, and `-s $sym` loads it

now i prove the rebuilt symbols fit THIS exact kernel by banner-matching them:

so when we run "vol -f $mem -s $sym banners.Banners 2>$null"

![Screenshot 2026-12-23 153856.png](/images/challenges/tailgate/tailgate_01.png)

that for find map that matches banner the symbol table claim
> [!note]- if u need more explain
>
> vol → run Volatility 3 (your memory-forensics tool)
> -f $mem → the file to analyze = the RAM dump
> -s $sym → the symbols folder = your "map" of the kernel
> banners.Banners → the plugin that scans the dump for kernel version strings
> 2>$null → hide the progress bars so the output is clean (cosmetic only)
>
> What a "banner" is
>
> Every Linux kernel has a version string baked into its memory literally:
> Linux version 6.8.12-edge (buildd@edge-build-02) ... Tue Oct 13 09:41:22 UTC 2026
> Think of it as the kernel's serial number. It's unique to one exact build (version + compiler + build date).
>
> Why the match = "readable" (the key idea)
>
> A RAM dump is just unlabeled bytes. To make sense of them, Volatility needs a symbol table, a map that says "a process struct is 9088 bytes, the name is at offset 1544, the socket table is at address X."
>
> That map is built for one specific kernel build. Use the wrong map and every offset is off → plugins spit garbage or crash.
>
> Here's the trick: the banner string lives in both places,
> - inside the memory image (the kernel put it there), and
> - recorded inside your symbol table (the ISF knows which kernel it describes).
>
> So when banners.Banners finds 6.8.12-edge in the dump and it matches the banner your symbol table claims → that's proof your map is the right one for this exact kernel. Every address will line up.
>
> ▎ 🔑 It's like checking the serial number on a key matches the lock before trusting it opens the door. Match = your "map" fits this memory → Volatility can now walk real structures by name (processes, eBPF programs, sockets, files). That's what "readable" means, not decryption, just interpretation.


 # ***so now we did first step to start the challenge*** 

## Q1 which eBPF program counts the stolen data? *(give its tag)*

**first thought:** it says "give its program **tag**". a tag = a fingerprint of a program's code → so this is a *list-the-programs* job, not packet sniffing. i need to see every eBPF program loaded in the kernel

**how do i list them?** i don't know the plugin off the top of my head → so i google "volatility list ebpf" → `linux.ebpf`. run it:
*==🟢vol -f $mem -s $sym linux.ebpf 2>$null==*
> [!note]- if u need more explain
> vol → run Volatility 3
> -f $mem → the RAM dump to read
> -s $sym → the kernel "map" (symbols)
> linux.ebpf → lists EVERY eBPF program in the kernel (walks the kernel's own table), this is how we get PAST the "clean" tc view and see the hidden one
> 2>$null → hide the progress bars

![Pasted image 20261223162147.png](/images/challenges/tailgate/tailgate_02.png)

**8 programs. which one is the thief?** i cross off the approved ones, the change ticket (CHG-4471) said only `edge_txstats` + the `sd_*` cgroup ones are allowed. that leaves 4 suspects: `sample`, `acct_tail` (both EXT / freplace), and `probe_udp`, `conn_filter` (both tracing, i'll save those for Q8)

**the 2 EXT ones look identical**, both freplace. how do i pick between them? the question says it "**counts** the stolen data" → the thief needs somewhere to STORE what it counts. but `linux.ebpf` doesn't show what each program owns. so i walk their maps with a helper:
*==🟢volshell -q -s $sym -f $mem -l --script scripts\wk_ebpf.py 2>$null==*
> [!note]- if u need more explain
> wk_ebpf.py → for each program, prints the MAPS it owns + when it loaded (dead-image stand-in for `bpftool prog show`)

![Pasted image 20261223212709.png](/images/challenges/tailgate/tailgate_03.png)

**now it's obvious:**
- `acct_tail` owns `qcfg, qcnt, qlog` = a config + a counter + a **ring buffer** (a log). a program with config + counter + log is RECORDING traffic. + it loaded ~2.8 days AFTER boot (during the attack, not at boot)
- `sample` owns only a size histogram, loaded at boot → a decoy

**near-miss:** i almost grabbed `sample` too (it's also an EXT), and i almost trusted the clean `tc` list and missed both. the MAPS are what separate the thief from the decoy

✅ **flag Q1 = 6367b48b88397add**  *(acct_tail's tag)*


## Q2 when was that program loaded? *(UTC)*

**i already have the thief (acct_tail). when did it load?** the walker already printed `load_time = 241643002675435`. i almost submit that… ✋ wait, that's a giant number, not a date it's **nanoseconds since the box booted** (the boot clock). so i can't read it as a time i need two things: when the box booted (real wall-clock) + this delta

**Step 1, boot time:**
*==🟢vol -f $mem -s $sym linux.boottime 2>$null==*
> [!note]- if u need more explain
> linux.boottime → reads the kernel clock and prints WHEN the box booted (wall-clock)
> why i need it: load_time counts ns SINCE boot, so i need the boot wall-time to turn it into a real date

→ boot = `2026-11-28 06:12:07.636274`

**near-miss:** i almost thought `linux.boottime` gives the flag. NO, it only gives the boot time ("when is zero") i still have to add the delta on top

**Step 2, add the delta (THIS makes the flag):**
*==🟢python -c "import datetime as d; b=d.datetime(2026,11,28,6,12,7,636274); print((b+d.timedelta(seconds=241643002675435/1e9)).strftime('%Y%m%dT%H%M%SZ'))"==*
> [!note]- if u need more explain
> b = d.datetime(2026,11,28,6,12,7,636274) → the boot time as a date object
> d.timedelta(seconds=241643002675435/1e9) → load_time ÷ 1e9 (ns → seconds) made into a duration (~2.8 days)
> b + timedelta → boot time + the duration = the real load moment
> .strftime('%Y%m%dT%H%M%SZ') → print it in the EXACT format the challenge wants (drops the fraction)

![Pasted image 20261223200210.png](/images/challenges/tailgate/tailgate_04.png)
→ `20261201T011930Z`

**near-miss #2:** the Rules say "drop the fraction, don't round", the real result is `01:19:30.6…` → truncate to `30`, NOT round to `31`

✅ **flag Q2 = 20261201T011930Z**


## Q3 what 4-byte marker does the program look for? *(8 hex, wire order)*

**first dumb idea:** 4 bytes? i'll just search the pcap/memory for them… wait. i don't KNOW the 4 bytes, the marker *is* the answer. i can't grep for something i'm trying to find. dead end. 😅

**so think:** who actually knows the marker? the program does, `acct_tail` checks every packet against it. so the marker has to be baked into the program somewhere: a constant in its code, or a value in one of its maps (and remember Q1, `acct_tail` owns a map literally called `qcfg` = "config" 👀). so i'll read the program's own code and watch how it checks a packet

**Step 1, pull the program's code out of the image:**
*==🟢volshell -q -s $sym -f $mem -l --script scripts\dump_bytecode.py 2>$null==*
> [!note]- if u need more explain
> dump_bytecode.py → copies acct_tail's instruction bytes to scripts\acct_tail.bin (dead-image stand-in for `bpftool prog dump xlated name acct_tail`)

u get → `dumped 136 instructions (1088 bytes) -> scripts\acct_tail.bin`
![Pasted image 20261223204717.png](/images/challenges/tailgate/tailgate_05.png)

**Step 2, disassemble it and READ the packet check:**
*==🟢python scripts\bpf_disasm.py scripts\acct_tail.bin==*
![Pasted image 20261223205120.png](/images/challenges/tailgate/tailgate_06.png)
scroll to where it checks the packet (around the `if w9 == …` line). you see:
```
83: w6 <<= 0x18
84: w6 |= w2
85: w6 |= w1              ; ← it assembles the 4 packet bytes into w6
86: r9 = *(u32 *)(r7 +0)  ; ← it loads qcfg[0] (a value from its config map)
87: w9 ^= w6              ; ← it XORs that config value INTO the packet bytes
89: if w9 == 0x13992a2a   ; ← then compares the result to a constant
```

**THE DISCOVERY, read lines 86 → 87 → 89 slowly.** a plain check would be `if packet == marker`. but that's NOT what this does. it XORs the packet bytes with `qcfg[0]` FIRST (line 87), THEN compares to `0x13992a2a`. so the real rule is:
**(packet_bytes XOR qcfg[0]) == 0x13992a2a**

so the marker is **NOT** `0x13992a2a`, that's the result AFTER the xor. the marker is split in two: a constant in the code + `qcfg[0]` in the map. *that's* why i could never just find it, it never exists whole
**first time i almost copied `0x13992a2a` and submitted it ✋ glad i read line 87.**

and XOR undoes itself → if `(packet ^ qcfg[0]) == 0x13992a2a` then **packet = 0x13992a2a ^ qcfg[0]**. i already have one half (`0x13992a2a`, read off line 89). now i need the other half → `qcfg[0]`

**Step 3, read the other half (qcfg[0]):**
*==🟢volshell -q -s $sym -f $mem -l --script scripts\read_map.py 2>$null==*
> [!note]- if u need more explain
> read_map.py → reads acct_tail's qcfg map and prints qcfg[0] (dead-image stand-in for `bpftool map dump name qcfg`)

u get → `qcfg[0] = 0x3ec026c1`
![Pasted image 20261223212756.png](/images/challenges/tailgate/tailgate_07.png)

**Step 4, reverse the XOR (my hand):**
*==🟢python -c "print(hex(0x13992a2a ^ 0x3ec026c1))"==*
→ `0x2d590ceb`
![Pasted image 20261223213107.png](/images/challenges/tailgate/tailgate_08.png)

**Step 5, fix the byte order (WIRE ORDER!!):**
almost submitted `2d590ceb` ✋ then i re-read the question → "wire order". x86 stores numbers **little-endian**, so the bytes on the wire are REVERSED. flip it:
*==🟢python -c "import struct; print(struct.pack('<I', 0x2d590ceb).hex())"==*
→ `eb0c592d`   (by hand: `2d 59 0c eb` reversed = `eb 0c 59 2d`)
![Pasted image 20261223213122.png](/images/challenges/tailgate/tailgate_09.png)

✅ **flag Q3 = eb0c592d**

**paranoia check** (the Rules said every answer has a 2nd source) → is it really on the exfil packets?
*==🟢python -c "from scapy.all import rdpcap; print([bytes(p['UDP'].payload)[6:10].hex() for p in rdpcap('network/tail_40min.pcapng') if p.haslayer('UDP') and p['UDP'].dport==443 and p['IP'].dst=='203.0.113.77'][:3])"==*
→ `['eb0c592d','eb0c592d','eb0c592d']` → yep, it's really on the wire ✅

**the 2 mistakes i nearly made:**
1. almost submitted `0x13992a2a` (the code constant) → WRONG, i hadn't accounted for the XOR on line 87
2. almost submitted `2d590ceb` → WRONG, forgot to byte-flip for wire order

**lesson:** see an XOR right before a compare? the value you SEE is not the target, the real one is hidden, XOR the operands back together and always re-check the required format (wire order / endianness) before u submit


## Q4 Which address received the stolen data? *(IPv4)*

**easy points… but it's not this question got me confused so it's a bait** before i touch a single tool i have to make some DECISIONS, because the challenge is actively trying to hand me the wrong ip

**🔸 decision 1, i went to do`docs/threat_intel.txt` i trust the docs?** `docs/threat_intel.txt` literally says the CDN `203.0.113.140` is the exfil endpoint, and calls `203.0.113.77` *"probably benign."* tempting, it's handing me the answer on a plate. but a doc that *hands* me an answer is exactly what i should distrust, and the note itself admits *"the feed has been wrong before."* → **NO, i don't trust the doc.**

**🔸 decision 2, do i follow the traffic volume?** in the NetFlow, the CDN `203.0.113.140` is the busiest talker by far. so "most traffic = the exfil" feels right. but volume is noise  a CDN is loud by nature, that proves nothing. → **NO, i don't follow the top talker.**

**🔸 decision 3, so what IS honest here?** the spy's **own log**. back in Q1, `acct_tail` owned a ring buffer called `qlog`, the implant wrote down where it sent every packet. that log has no reason to lie to me. → **i read `qlog`

**so i just read the ring and see what's actually in it.** i dump every record's destination:
*==🟢volshell -q -s $sym -f $mem -l --script scripts\dump_ring.py 2>$null==*
> [!note]- if u need more explain
> dump_ring.py → lists every (dst ip, flags) pair in the 512-slot qlog ring + how many records. no interpretation, i read it myself

![Pasted image 20261224114810.png](/images/challenges/tailgate/tailgate_10.png)

**and at first it's confusing:**
```
DST IP           FLAGS        RECORDS
203.0.113.77     0x00000000   488
198.51.100.64    0x00000001   8
192.0.2.71       0x00000001   6
203.0.113.5      0x00000001   6
198.51.100.200   0x00000001   3
192.0.2.90       0x00000001   1
```
wait… the implant's OWN log has **six** different destinations? did it exfil to all of them? that can't be right, i expected one

**then i look at the FLAGS column.** 💡 every record going to `203.0.113.77` has `flags = 0x0`. EVERY other ip has `flags = 0x1`. that's not a coincidence, the implant is **tagging** records with that bit. so bit 0 means "discard": a near-miss it logged but didn't actually send, sprayed to junk RFC-5737 addresses to muddy the water. the REAL sends are the ones with the bit **clear**

 so the answer is the only ip with `flags = 0`: `203.0.113.77` (488 records), the other 24 (`flags = 0x1`) are decoys i was never meant to count

✅ **flag Q4 = 203.0.113.77**

**cross-check** (Rules: every answer has a 2nd source): from Q3, the marker `eb0c592d` only shows up on the exfil frames going to `203.0.113.77` on the wire, memory (the ring) and the pcap agree. ✅

**near-misses:**
1. almost submitted the CDN `203.0.113.140` (what the note blamed + the loudest talker) → WRONG, that's the whole decoy story
2. almost counted the discarded records → WRONG, those are near-miss decoys; honour `flags & 1`

**lesson:** when a document *hands you an answer*, distrust it, real evidence is derived, not given. and read a record's flags before you trust the record
u will need these lessons i real world work<3


## Q5 When did the first packet of stolen data leave the gateway? *(UTC)*

**my first instinct: the ring already has the answer.** in Q4 every `qlog` record had a `ts` field. so the OLDEST record = the first packet, right? just sort the ring by time and take the earliest. easy

**…except that's wrong, and it took me a second to see why.** `qlog` is a **ring** buffer, 512 slots, and once it's full each new write overwrites the oldest. the implant ran for ~10 days and sent **thousands** of packets. 512 slots can only hold the most recent ~512 of them. so the oldest record still in the ring is NOT the first packet, it's just the oldest one that hasn't been overwritten yet (and it's dated days after the program even loaded on Dec 1) **the first packet got overwritten ages ago, memory literally cannot answer "the FIRST packet."**

**so where's the full history?** the provider note says the upstream router's **NetFlow** export covers *"the whole period"*,every flow, including ones long gone from the ring, that's my source now, not memory

**so i open `network/netflow_collector.pcapng` in Wireshark.** it's UDP to port 2055, so Wireshark auto-dissects it as Cisco NetFlow. easy, right? no

**🧱 wall 1, every packet looks identical.** the packet list just repeats `100.64.12.1:50021 → 10.20.0.5:2055` over and over. of course, that's only the router→collector *envelope*. the real flows are packed INSIDE the UDP payload. so i expand a packet to find them:
```
Cisco NetFlow/IPFIX
  └─ FlowSet 1 [data]
       └─ Flow 1   ← SrcAddr, DstAddr, SrcPort, DstPort, Octets, Packets, StartTime …
       └─ Flow 2
       └─ …          (one export carries MANY flows)
```
![Pasted image 20261224123057.png](/images/challenges/tailgate/tailgate_11.png)
**🧱 wall 2, half the flows won't even decode.** NetFlow v9 is *template-based*: Wireshark can't decode a data flowset until it has SEEN the template packet  and here the template arrives **late**, so the early exports show up raw/undecoded and my `cflow.dstaddr == 203.0.113.77` filter silently misses them. on top of that the provider note warned the collector span **shows some packets twice**, and the flow start-times ride a 32-bit uptime counter that **wraps**

**this NetFlow is deliberately annoying to eyeball**  late template + duplicate exports + a wrapping clock. clicking through 5000 packets is a losing game. so i write a tiny parser instead: cache the template once, drop duplicate exports by sequence, unwrap the uptime:
*==🟢python scripts\nf_decode.py network\netflow_collector.pcapng==*
> [!note]- if u need more explain
> nf_decode.py → scapy reads the pcap, then i unpack the v9 records by hand: cache the template, dedup by sequence number, unwrap the 32-bit uptime. prints the first C2 contact vs the first DATA flow

> [!info]- 📖 never heard of NetFlow? read this first (zero knowledge)
> a router can't save every packet (way too much data), so instead it writes a one-line **summary** for each "flow", one conversation between two ip/port pairs, like *"host A sent host B 1,200 packets / 1.4 MB on udp/443, from 07:31 to 07:33."* it ships those summaries to a "collector" as little UDP messages, and **that's what this pcap is**, not packets, but *summaries of who talked to who, when, and how much, for the whole period.* perfect for "when did data first leave" (Q5) and "how many bytes" (Q6)
>
> **why it needs a "template":** NetFlow v9 doesn't label its fields. the router first sends a **template** once, *"my records will be: src ip, dst ip, src port, dst port, bytes, packets, start-time, end-time"*, then sends raw **data records** in that exact shape. if you didn't catch the template, the data is just unlabeled numbers. (that's wall 2, the template arrives late.)
>
> **the time trick:** each flow's start-time isn't a date, it's "milliseconds since the router booted" (a counter). to get a real date you do `router_wallclock_now − (uptime_now − flow_start_uptime)`. and that counter is only **32-bit**, so it rolls back to 0 every ~49 days, if a flow started before a rollover, you add `2³²` back. (that's trap 3.)

> [!note]- 🐍 the whole parser (~50 lines of python + scapy, no magic)
> ```python
> import sys, struct, datetime as dt
> from scapy.all import rdpcap
> 
> pcap = sys.argv[1]
> pkts = rdpcap(pcap)
> # a NetFlow pcap = UDP messages to port 2055. grab each message's payload:
> payloads = [bytes(p['UDP'].payload) for p in pkts if p.haslayer('UDP') and p['UDP'].dport == 2055]
> 
> # which field-id means what (NetFlow v9 field types)
> FIELD = {1:'in_bytes',2:'in_pkts',7:'l4_src',8:'ipv4_src',11:'l4_dst',12:'ipv4_dst',22:'first_sw'}
> templates, flows, seen, dup = {}, [], set(), 0
> 
> for pl in payloads:
>     ver, count, sysup, unixs, seq, srcid = struct.unpack('>HHIIII', pl[:20])  # the 20-byte header
>     if ver != 9: continue
>     if (srcid, seq) in seen:        # we've seen this sequence number -> DUPLICATE export, skip it
>         dup += 1; continue
>     seen.add((srcid, seq)); off = 20
>     while off + 4 <= len(pl):        # walk the flowsets inside this message
>         fsid, length = struct.unpack('>HH', pl[off:off+4]); body = pl[off+4:off+length]
>         if length == 0: break
>         if fsid == 0:                # fsid 0 = a TEMPLATE -> remember the field layout
>             o = 0
>             while o + 4 <= len(body):
>                 tid, fcnt = struct.unpack('>HH', body[o:o+4]); o += 4; fields = []
>                 for _ in range(fcnt):
>                     ft, fl = struct.unpack('>HH', body[o:o+4]); o += 4; fields.append((ft, fl))
>                 templates[tid] = fields
>         elif fsid >= 256 and fsid in templates:   # a DATA record -> decode it using the template
>             tmpl = templates[fsid]; rlen = sum(fl for _, fl in tmpl); o = 0
>             while o + rlen <= len(body):
>                 rec = {'_sysup': sysup, '_unixs': unixs}
>                 for ft, fl in tmpl:
>                     v = int.from_bytes(body[o:o+fl], 'big'); o += fl
>                     if ft in FIELD: rec[FIELD[ft]] = v
>                 flows.append(rec)
>         off += length
> 
> def ip(x): return ".".join(str((x >> s) & 255) for s in (24, 16, 8, 0))
> C2, MASK = "203.0.113.77", 0xFFFFFFFF
> # start-time = export_wallclock - (export_uptime - flow_start_uptime); the &MASK = the 32-bit unwrap
> sa    = lambda f: f['_unixs'] - ((f['_sysup'] - f['first_sw']) & MASK) / 1000.0  # with the 32-bit unwrap
> sa_nw = lambda f: f['_unixs'] -  (f['_sysup'] - f['first_sw'])        / 1000.0   # without it -- i print BOTH, i don't assume which is right
> fmt   = lambda t: dt.datetime.utcfromtimestamp(t).strftime('%Y%m%dT%H%M%SZ')
> 
> print("duplicate exports dropped:", dup)
> tgt  = [f for f in flows if ip(f.get('ipv4_dst',0)) == C2 and f.get('l4_dst') == 443]
> data = [f for f in tgt if f.get('l4_src') != 40443]      # drop the :40443 keepalive (control, no data)
> print("first C2 contact (keepalive) :", fmt(sa(sorted(tgt,  key=sa)[0])))   # fixed port + ~0 bytes -> control, not data
> print("first DATA, NOT unwrapped    :", fmt(sa_nw(sorted(data, key=sa)[0]))) # lands in 2027 -> impossible for a capture
> print("first DATA, unwrapped        :", fmt(sa(sorted(data, key=sa)[0])))    # fits the timeline -> the real one
> ```


**what it does, in plain words:**
1. **read the pcap**, keep only the NetFlow messages (UDP to port 2055)
2. for each message: if its **sequence number** is one we've seen → it's a **duplicate**, skip it. if it's a **template** → remember the field layout. if it's a **data record** → decode it with the remembered template
3. find the flows going to the C2 (`203.0.113.77:443`), drop the `:40443` keepalive, sort by start-time, and print the first one, once the normal (buggy) way and once with the `& 0xFFFFFFFF` **uptime unwrap** so you can see the trap vs the real answer

![Pasted image 20261224123729.png](/images/challenges/tailgate/tailgate_12.png)

**now i read the output, and it fights me three times before it gives up the answer. i didn't know these traps were coming; each one showed up as something looking *wrong*, and i had to figure out why.**

**😕 weird thing #1, my counts look too high.** when i first printed the totals, the numbers felt inflated. so i printed the raw export count and noticed something: some exports repeat, the **same sequence number twice**. and the provider note did say *"the span shows some packets twice."* so these are **duplicate exports** (135 of them). fix: remember each export's sequence number and skip ones i've already seen. *(for Q5 this barely matters, but it'll wreck the byte count in Q6.)*

**😕 weird thing #2, is the first flow even the answer?** the earliest flow to `203.0.113.77` starts `06:54:19Z` on source port `40443`. i almost wrote that down. but something nags: that flow carries almost no bytes, and EVERY later flow uses a *different* source port while this one is always `40443`. that's not data, it's a **keepalive**, the C2's control channel going "still alive." the question asks for the first **DATA** packet. so i drop port `40443` and take the first flow that actually carries payload. `06:54:19` was a decoy

**😕 weird thing #3, the time is in the FUTURE?!** i compute that first data flow's start time and get `2027-01-20`, a month AFTER the box was even captured. that's impossible, so *my math* is wrong, not the data. turns out the start-time isn't a date, it's "milliseconds since the router booted," and that counter is only **32-bit**, so it **rolled over** between when the flow started and when it got exported. i add `2^32` ms back and it snaps to `07:31:19Z` on Dec 1, right after the implant loaded at `01:19`. *now* it's believable

> [!tip]- 🤔 so how do i KNOW which line is correct and which are wrong?
> i don't pick by guessing or by a key, i print all three and ask of each: *is this even physically possible?*
> - **`06:54:19Z` (the keepalive)** → **wrong.** it's the control channel: a fixed port `40443` carrying almost no bytes. the question asks for the first *data* packet, and this one carries none. it's contact, not theft
> - **`2027-01-20` (time without the unwrap)** → **wrong.** that's a month *after* the box was captured on Dec 8. a memory capture **cannot** contain a flow that starts in the future, that's impossible, so *my calculation* is broken, not the data
> - **`07:31:19Z` (time with the unwrap)** → **right.** it's *before* the Dec 8 capture, and right *after* the implant loaded at `01:19` (Q2). it contradicts nothing i already know
>
> **the rule:** the correct answer is the only one that doesn't break reality. the wrong ones each violate something (no payload / a future date); the right one fits the whole timeline. that's how you judge without ever seeing an answer key

so the real first stolen packet is **37 minutes after that keepalive**:

✅ **flag Q5 = 20261201T073119Z**

**cross-check** (Rules: 2nd source): this `07:31` is right after the program loaded at `01:19` (Q2), load the counter, then (hours later) the data starts flowing. the timeline is consistent. ✅

**near-misses:**
1. almost read the oldest ring record → WRONG, a 512-slot ring can't reach back to the first packet
2. almost submitted the keepalive `20261201T065419Z` → WRONG, that's the control channel, no data
3. almost submitted `2027-01-20…` → WRONG, forgot to unwrap the 32-bit uptime

**lesson:** a ring buffer only holds *recent* history, for "the first ever" you need a source that saw the whole period. and when a timestamp lands in the future, suspect a counter rollover


## Q6 How many bytes of stolen data did the gateway send? *(integer, whole Ethernet frames, 802.1Q tag included, no FCS)*

**i already have the NetFlow decoded, so this feels like a gimme: just add up the bytes going to the C2.** same filter as Q5 (to `203.0.113.77:443`, drop the `40443` keepalive), sum the `in_bytes` field:
*==🟢python scripts\nf_bytes.py network\netflow_collector.pcapng==*
> [!note]- if u need more explain
> nf_bytes.py → same v9 parser as Q5 (dedup included), but now it SUMS the byte counts of the exfil flows instead of timing them

![Pasted image 20261224140220.png](/images/challenges/tailgate/tailgate_13.png)

i get **6,848,766** bytes over **5695** packets. done? i almost paste it in

**😕 wait, re-read the question: "whole Ethernet frames."** NetFlow counts **IP bytes** (layer 3, starting at the IP header). but the question wants the **whole Ethernet frame** (layer 2, the envelope wrapped around every packet). so NetFlow's number is short by one L2 header *per packet* i have to add it back

**how big is that header?** a plain Ethernet header is **14 bytes** (6 dst mac + 6 src mac + 2 type). so `6,848,766 + 14×5695 = 6,928,496`. paste it? ✋ not yet

**😕 the question's own format hint says "802.1Q tag included, no FCS".** why spell out VLAN tagging unless it changes the number? and the change ticket warned *"the router counts IP bytes, our classifier sees whole frames, the two will never match."* that's a pre-warning that framing matters. so i don't trust the `+14` guess, i open the mirror capture and **LOOK at a real frame.**

**open `network/tail_40min.pcapng` in Wireshark** and filter to the exfil frames:
```
ip.dst == 203.0.113.77 && udp.port == 443
```
click any frame and read the layers in the detail pane:
```
Frame 1: 1372 bytes on wire …
Ethernet II
802.1Q Virtual LAN      ← 👀 THERE it is — a VLAN tag between Ethernet and IP
Internet Protocol Version 4
User Datagram Protocol
```
![Pasted image 20261224140359.png](/images/challenges/tailgate/tailgate_14.png)

there's the proof with my own eyes: an **802.1Q Virtual LAN** layer. a VLAN tag is **4 bytes** on top of the normal 14-byte Ethernet header → **18 bytes** per frame, not 14.

**and to be sure it's EVERY frame (not just the one i clicked), i confirm it in code:**
*==🟢python -c "from scapy.all import rdpcap; ps=[p for p in rdpcap('network/tail_40min.pcapng') if p.haslayer('UDP') and p['UDP'].dport==443 and p['IP'].dst=='203.0.113.77']; print('frames:',len(ps),' VLAN-tagged:',sum(1 for p in ps if p.haslayer('Dot1Q')))"==*
> [!note]- if u need more explain
> this opens the capture, keeps only the exfil frames (udp/443 to the C2), and counts how many carry a Dot1Q (802.1Q VLAN) layer, so i know the tag is on ALL of them, not just one

→ `frames: 188   VLAN-tagged: 188`
![Pasted image 20261224140500.png](/images/challenges/tailgate/tailgate_15.png)

**188 of 188** frames tagged, unanimous. (and "no FCS" per the Rules, so i do NOT add the 4-byte trailing checksum.) so:
`6,848,766 + 18×5695 = 6,951,276`

✅ **flag Q6 = 6951276**

**cross-check** (Rules: 2nd source): the framing isn't a guess, **188/188** frames in the capture carry the VLAN tag, so `+18` is *measured*, not assumed. ✅

**near-misses:**
1. IP bytes `6,848,766` → WRONG, that's NetFlow's layer-3 count, not whole frames
2. `+14` plain Ethernet → `6,928,496` → WRONG, the uplink is VLAN-tagged, so it's `+18`
3. forgot to dedup → inflated (the 135 duplicate exports double-count bytes)
4. counted the keepalives too (all source ports) → `7,020,460` → WRONG, those carry no stolen data

**lesson:** "bytes" is ambiguous until you pin the *layer*, NetFlow counts IP bytes, the question wanted whole frames. when a brief specifies framing (`802.1Q, no FCS`), it's handing you the exact math, then you measure the frame size on the wire instead of assuming


## Q7 the loader exited, but the hook kept running. what bpffs pin keeps it attached? *(full path)*

**the puzzle is in the question: the loader program installed the hook and exited seconds later, yet `acct_tail` kept counting for 10 days. how does a program stay attached when nothing is holding it?**

the rule that makes this a puzzle: an eBPF hook stays alive only while **something holds a reference to it**, and normally that something is the process that created it. so when the loader exits, nothing references the hook, and the kernel should delete it. but it didn't.

**think of the hook like a shared Google Doc** 📄: it gets deleted once everyone who opened it closes it. the loader opened it, then exited, so it should be gone, unless someone **"starred" it**, saved a permanent shortcut. on Linux that shortcut is a **pin**: a file on the bpf filesystem (`/sys/fs/bpf`) that keeps the eBPF object alive even after its creator dies. that's the standard persistence trick, and it means **Q7 is really "find the shortcut file"**. so i list the pins:

*==🟢vol -f $mem -s $sym linux.pagecache.Files 2>$null | Select-String "/sys/fs/bpf"==*
> [!note]- if u need more explain
> linux.pagecache.Files → lists filenames the kernel has cached in memory; i filter to `/sys/fs/bpf` to see every pin

![Pasted image 20261224141404.png](/images/challenges/tailgate/tailgate_16.png)

**😕 but there are six pins under `/sys/fs/bpf/edge/`.** "a pin exists" isn't the answer, i have to pick the *right* one:
```
/sys/fs/bpf/edge/edge_tx        2026-11-28 06:12:10   (approved map, from CHG-4471)
/sys/fs/bpf/edge/edge_txstats   2026-11-28 06:12:10   (approved)
/sys/fs/bpf/edge/sample_link    2026-11-28 06:12:10   (a link)
/sys/fs/bpf/edge/probe_link     2026-11-28 06:12:10   (a link)
/sys/fs/bpf/edge/conn_link      2026-11-28 06:12:10   (a link)
/sys/fs/bpf/edge/acct_ext       2026-12-01 01:19:30   👈
```

**💡 the timestamps give it away.** five of the six were created at **boot** (`2026-11-28 06:12:10`), they are part of the normal system. but **`acct_ext`** was created `2026-12-01 01:19:30`, and that time is familiar: it is **exactly when `acct_tail` loaded** (my Q2 flag `20261201T011930Z`). the attacker pinned their hook the moment they installed it; everything else was already there since boot. nobody told me which pin, the timestamp matching Q2 pointed right at it.

✅ **flag Q7 = /sys/fs/bpf/edge/acct_ext**

**cross-check** (2nd source): two signals land on the same pin, its **name** (`acct_ext` = the `acct_tail` EXT link) *and* its **creation time** (= acct_tail's load time from Q2) ✅

**near-misses:**
1. "there is a pin under `/sys/fs/bpf/edge/`" → not enough, there are six
2. the decoy links `sample_link` / `probe_link` / `conn_link` are pinned too → but boot-time, and they belong to other programs
3. the approved `edge_tx` / `edge_txstats` pins → the legit accounting ones from CHG-4471

**lesson:** when something outlives the process that created it, find *what is holding it*, on bpffs a pin is a reference that survives its creator. and when a pile of look-alikes exists, the **timestamp** (born during the attack vs at boot) separates the attacker's from the system's


## Q8, which eBPF program hides the C2 socket from `ss`? *(give its tag)*

think of `ss` as asking a receptionist, "read me every network connection on the box". the responder did exactly that and saved it (`docs/ss_tunp.txt`), it came back clean, no C2, only a CDN, plus a note calling `kworker/u9:1` "a kernel thread, no sockets". but this whole challenge keeps teaching one thing, the live tools lie, so i check the kernel's own records, not the receptionist

**step 1, is the secret connection actually there?** `203.0.113.77` is the C2 from Q4, so i look for it in the kernel's real socket table:
*==🟢vol -f $mem -s $sym linux.sockstat 2>$null | Select-String "203.0.113.77"==*
> [!note]- if u need more explain
> linux.sockstat reads the kernel's real socket tables straight from the image, which ss cannot doctor

![Pasted image 20261224144251.png](/images/challenges/tailgate/tailgate_17.png)
```
kworker/u9:1   pid 394   UDP   100.64.12.2:40443  ->  203.0.113.77:443
```
there's the hidden line, a live socket to the C2 owned by `kworker/u9:1` (a process wearing a kernel-thread name, but a real kernel worker owns no sockets, this one does). alive in the kernel, missing from `ss`, so something is deleting it from the list

**😕 how?** `ss` does not read the kernel directly, it reads the file `/proc/net/udp`, which the kernel prints one line per socket using a function called `udp4_seq_show`, THAT function is the receptionist. a tracing program hooked on it can whisper "skip that line" whenever the C2 socket comes up, so the socket stays live but never gets read out

**step 2, who is on the receptionist's shoulder?** in Q1 i parked two `TRACING` programs, `probe_udp` and `conn_filter`, one must be on `udp4_seq_show`, so i resolve what each actually hooks:
*==🟢volshell -q -s $sym -f $mem -l --script scripts\q8_attach.py 2>$null==*
> [!note]- if u need more explain
> q8_attach.py reads each tracing program's aux->attach_func_name, the kernel function it is grafted onto

![Pasted image 20261224144459.png](/images/challenges/tailgate/tailgate_18.png)
```
probe_udp     ->  udp_sendmsg     (the SEND path = innocent decoy)
conn_filter   ->  udp4_seq_show   (the list-printer = the hider) 👈
```

**there's the answer, found not guessed.** `conn_filter` sits on `udp4_seq_show`, the exact function that reads out each `/proc/net/udp` line, so the listing comes out filtered. `probe_udp` is on `udp_sendmsg`, the send path, a decoy

✅ **flag Q8 = `8cecc6ee9c766d14`**  *(conn_filter's tag)*


**cross-check:** the socket (`kworker/u9:1` to `203.0.113.77:443`) is the same C2 as Q4 and the same `40443` port as the Q5 keepalive, every thread ties back to one channel ✅

**near-misses:**
1. trusting `ss_tunp.txt` ("no C2 socket") gets you nowhere, the live listing is filtered
2. `probe_udp` (`999e95afc07f2282`) is a tracing program too, but it is on the send path, not the listing function

**lesson:** `ss` and `netstat` read `/proc`, which an implant can doctor, the memory image carries the real socket tables. when a socket is live in the kernel but missing from the listing, hunt for the program hooked on the function that *prints* the listing


## the whole chain on one map 🗺️

every question fed the next. here is the full solve on one page, method on the arrow, flag on the right:

```
Step 0   make the memory readable
         vol ... banners.Banners                      ->  symbols match 6.8.12-edge
   |
   v
Q1   which program is the thief?
         linux.ebpf  +  wk_ebpf.py (maps)             ->  acct_tail owns qcfg+qcnt+qlog   =  6367b48b88397add
   |
   v
Q2   when did it load?
         load_time + linux.boottime, add the delta    ->  boot + 2.8 days                 =  20261201T011930Z
   |
   v
Q3   what marker does it hunt?
         dump bytecode, (packet ^ qcfg[0]) == const   ->  0x13992a2a ^ 0x3ec026c1, flip   =  eb0c592d
   |
   v
Q4   where did it send?
         dump_ring.py, honour flags & 1               ->  committed records, one IP       =  203.0.113.77
   |
   v
Q5   first stolen packet?   (ring too recent -> NetFlow)
         nf_decode.py: dedup, skip keepalive, unwrap  ->  first DATA flow                 =  20261201T073119Z
   |
   v
Q6   how many bytes?
         nf_bytes.py (IP bytes) + Wireshark (802.1Q)  ->  6,848,766 + 18/frame            =  6951276
   |
   v
Q7   what keeps the hook alive?
         pagecache | grep /sys/fs/bpf, read the times ->  pin born at the load time       =  /sys/fs/bpf/edge/acct_ext
   |
   v
Q8   who hides the C2 socket from ss?
         linux.sockstat + q8_attach.py                ->  conn_filter on udp4_seq_show    =  8cecc6ee9c766d14
```

**the one thread through all 8:** every live tool on the box (`tc`, `ss`, the counters, the threat-intel note) was lying, because the implant lives UNDER them in the kernel. the memory image and the raw captures are the only honest witnesses, so whenever a tool and the image disagreed, i believed the image

THANKS for reading, hope it was as fun to solve as it was cruel to build ;-) <3
