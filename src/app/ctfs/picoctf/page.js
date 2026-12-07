"use client";

import CtfDossierShell, {
  ScreenshotCard,
  CodeBox,
  ShareChallengeButton,
  FlagCard,
} from "@/components/CtfDossierShell";

export default function PicoCtfPage() {
  const challenges = [
    {
      id: "rogue-tower",
      num: "01",
      title: "Rogue Tower",
      category: "Network Forensics",
      points: "350 PTS",
      badge: "IMSI CATCHER // KPA XOR",
      tagline: "Cellular IMSI Catcher & HTTP Exfiltration KPA",
      flag: "picoCTF{r0gu3_c3ll_t0w3r_dbc40831}",
      sections: [
        { id: "rt-beacon", title: "01. Spotting Rogue Base Station" },
        { id: "rt-imsi", title: "02. Tracking Victim IMSI" },
        { id: "rt-stream", title: "03. HTTP Stream Reassembly" },
        { id: "rt-kpa", title: "04. KPA XOR Decryption & Flag" },
      ],
    },
    {
      id: "m00nwalk2",
      num: "02",
      title: "m00nwalk2",
      category: "Audio Forensics",
      points: "300 PTS",
      badge: "SSTV // STEGHIDE",
      tagline: "SSTV Audio Demodulation & Steghide LSB Carving",
      flag: "picoCTF{the_answer_lies_hidden_in_plain_sight}",
      sections: [
        { id: "mw2-arch", title: "01. Dual-Layer Audio Stego" },
        { id: "mw2-sstv", title: "02. Demodulating Clues 1–3" },
        { id: "mw2-steghide", title: "03. Carving LSB Data & Flag" },
      ],
    },
    {
      id: "webnet0",
      num: "03",
      title: "WebNet0",
      category: "Network Forensics",
      points: "350 PTS",
      badge: "TLS // RSA DECRYPT",
      tagline: "TLS Traffic Decryption with RSA Private Key",
      flag: "picoCTF{nongshim.shrimp.crackers}",
      sections: [
        { id: "wn-rsa", title: "01. Loading RSA Key in Wireshark" },
        { id: "wn-http", title: "02. Inspecting Decrypted HTTP" },
        { id: "wn-cli", title: "03. tshark CLI Extraction & Flag" },
      ],
    },
    {
      id: "b1g-mac",
      num: "04",
      title: "B1g_Mac",
      category: "Anti-Forensics",
      points: "350 PTS",
      badge: "NTFS MACB // WINDBG EIP",
      tagline: "Windows Timestomper Reversing & WinDbg EIP Hijack",
      flag: "picoCTF{M4cTim35!}",
      sections: [
        { id: "bm-zip", title: "01. 7-Zip Timestamp Preservation" },
        { id: "bm-ghidra", title: "02. Ghidra Decode Discovery" },
        { id: "bm-windbg", title: "03. WinDbg EIP Hijack & Flag" },
      ],
    },
    {
      id: "c0rrupt",
      num: "05",
      title: "c0rrupt",
      category: "File Repair",
      points: "250 PTS",
      badge: "PNG // HEX SURGERY",
      tagline: "PNG Binary Specification & Chunk Reconstruction",
      flag: "picoCTF{c0rrupt10n_15_n3v3r_50_b4d_534e7cb8}",
      sections: [
        { id: "cr-spec", title: "01. PNG Header & Reference Hex" },
        { id: "cr-fixes", title: "02. Fixing Magic, IHDR, pHYs & IDAT" },
        { id: "cr-solver", title: "03. Repaired Image & Flag" },
      ],
    },
    {
      id: "like1000",
      num: "06",
      title: "like1000",
      category: "Archive Forensics",
      points: "250 PTS",
      badge: "1000 TARS // PYTHON",
      tagline: "Matryoshka Recursive TAR Decompression",
      flag: "picoCTF{l0t5_0f_tar5}",
      sections: [
        { id: "lk-loops", title: "01. Shell & Python Unpackers" },
        { id: "lk-flag", title: "02. Extracted Flag Image" },
      ],
    },
    {
      id: "shark-on-wire-2",
      num: "07",
      title: "Shark on Wire 2",
      category: "Network Forensics",
      points: "300 PTS",
      badge: "UDP PORT // STEGO",
      tagline: "UDP Source Port Covert Channel & Sentinels",
      flag: "picoCTF{p1LLf3r3d_data_v1a_st3g0}",
      sections: [
        { id: "sw2-decoy", title: "01. Stream 6 Decoy & Sentinels" },
        { id: "sw2-port22", title: "02. Port 22 Covert Channel" },
        { id: "sw2-decode", title: "03. Decoding & Solver Script" },
      ],
    },
    {
      id: "what-lies-within",
      num: "08",
      title: "What Lies Within",
      category: "Steganography",
      points: "150 PTS",
      badge: "ZSTEG // RGB LSB",
      tagline: "LSB RGB Bitplane Extraction",
      flag: "picoCTF{h1d1ng_1n_th3_b1t5}",
      sections: [
        { id: "wlw-zsteg", title: "01. Bitplane Scan via StegoToolkit" },
        { id: "wlw-python", title: "02. Python PIL Solver & Flag" },
      ],
    },
  ];

  const rtBeacon = `tshark -r rogue_tower.pcap -Y "udp.port == 55000" -T fields -e data.text`;
  const rtVictim = `tshark -r rogue_tower.pcap -Y "http.user_agent contains '92058'" -T fields -e ip.src -e http.user_agent`;
  const rtSolver = `python -c "import base64; b = base64.b64decode('QFFWWnZjfkxCCFJABmhbBFxUakEFQAtFb1xXVgEHAAQBRQ=='); key = b'08555787'; print(bytes([x ^ key[i % len(key)] for i, x in enumerate(b)]).decode())"`;

  const mw2Sstv = `sstv -d clue1.wav -o clue1.png
sstv -d clue2.wav -o clue2.png
sstv -d clue3.wav -o clue3.png`;
  const mw2Steghide = `steghide extract -sf message.wav -p hidden_stegosaurus
cat steganopayload*.txt`;

  const wnTsharkPs = `& "C:\\Program Files\\Wireshark\\tshark.exe" -r .\\capture.pcap -Y "http" -V | Select-String "pico"`;
  const wnTsharkLinux = `tshark -r capture.pcap -Y "http" -V | grep -i "pico"`;

  const bmWindbg = `0:000> bp main+0x1c20
0:000> g
0:000> r eip=main+0x1afe
0:000> g`;
  const bmOneliner = `python -c "import zipfile, struct; z=zipfile.ZipFile('b1g_mac.zip'); print(''.join(chr((m&0xffff)>>8)+chr(m&0xff) for m in [struct.unpack('<Q', f.extra[12:20])[0] for f in z.infolist() if ' - Copy.bmp' in f.filename]))"`;

  const crSolver = `with open("mystery", "rb") as f:
    data = bytearray(f.read())

data[0:8] = b"\\x89PNG\\r\\n\\x1a\\n"        # Magic Header
data[12:16] = b"IHDR"                    # First Chunk Type
data[0x46:0x4A] = b"\\x00\\x00\\x16\\x25" # pHYs Chunk Data
data[0x53:0x5B] = b"\\x00\\x03\\x18\\x51IDAT" # IDAT Length + Name

with open("fixed.png", "wb") as f:
    f.write(data)`;

  const lkSolver = `import tarfile, os

for i in range(1000, 0, -1):
    tar_name = f"{i}.tar"
    if os.path.exists(tar_name):
        with tarfile.open(tar_name, "r") as tar:
            tar.extractall()
        os.remove(tar_name)

if os.path.exists("filler.txt"):
    os.remove("filler.txt")`;

  const sw2Ps = `(& "C:\\Program Files\\Wireshark\\tshark.exe" -r .\\capture.pcap -Y "udp.dstport == 22 && udp.srcport > 5000" -T fields -e udp.srcport | ForEach-Object { [char]([int]$_ - 5000) }) -join ''`;
  const sw2Py = `import struct

with open('capture.pcap', 'rb') as f:
    f.read(24)
    flag = ''
    while True:
        pkt_hdr = f.read(16)
        if len(pkt_hdr) < 16:
            break
        _, _, incl_len, _ = struct.unpack('<IIII', pkt_hdr)
        pkt_data = f.read(incl_len)
        if struct.unpack('>H', pkt_data[12:14])[0] == 0x0800 and pkt_data[23] == 17:
            sport, dport = struct.unpack('>HH', pkt_data[34:38])
            if dport == 22 and sport > 5000:
                flag += chr(sport - 5000)
print(flag)`;

  const wlwPy = `from PIL import Image

img = Image.open('buildings.png')
pixels = img.load()
w, h = img.size
bits = [c & 1 for y in range(h) for x in range(w) for c in pixels[x, y][:3]]
raw = bytes(int(''.join(map(str, bits[i:i+8])), 2) for i in range(0, len(bits) - 7, 8))
txt = raw.decode('latin1', errors='ignore')
s = txt.index('picoCTF{')
print(txt[s:txt.index('}', s) + 1])`;

  return (
    <CtfDossierShell
      breadcrumbName="PicoCTF"
      pillText="PICOCTF // SCREENSHOT-VERIFIED FORENSICS ARCHIVE"
      title="PicoCTF: Forensics & Binary Reversing Archive"
      subtitle="All 8 screenshot-verified PicoCTF investigations gathered into a single dossier: Rogue Tower IMSI catcher triage, m00nwalk2 SSTV/steghide carving, WebNet0 RSA TLS decryption, B1g_Mac WinDbg EIP hijacking, c0rrupt PNG hex repair, like1000 tar recursion, Shark on Wire 2 UDP port stego, and What Lies Within RGB LSB extraction."
      stats={[
        { label: "Operations", value: "8 Challenges" },
        { label: "Captured Flags", value: "8 / 8 Solved", colorClass: "text-emerald-400" },
        { label: "Categories", value: "Net / Steg / Rev", colorClass: "text-amber-400" },
        { label: "Verification", value: "Screenshot Proof", colorClass: "text-cyan-400" },
      ]}
      bannerSrc="/images/picoctf_ctf_banner.jpg"
      bannerAlt="PicoCTF Forensics Archive Banner"
      challenges={challenges}
    >
      {/* 01. ROGUE TOWER */}
      <article id="rogue-tower" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                OP 01 // NETWORK FORENSICS
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">350 PTS</span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-red-400 border border-zinc-800">CELLID: 92058</span>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="rogue-tower" challengeTitle="Rogue Tower" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            Rogue Tower: Cellular IMSI Catcher &amp; KPA Decryption
          </h2>
          <p className="text-sm text-zinc-400">
            Evidence: <code className="text-cyan-300">rogue_tower.pcap</code> • Victim IMSI: <code className="text-amber-400">310410308555787</code>
          </p>
        </header>

        <section id="rt-beacon" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            01. Spotting the Rogue Base Station (UDP 55000)
          </h3>
          <ScreenshotCard
            src="/images/rogue_tower/beacon.png"
            caption="Wireshark UDP 55000 Tower Beacons"
            alt="Wireshark UDP Tower Beacons"
          />
          <CodeBox title="tshark Beacon Filter" code={rtBeacon} />
          <div className="bg-[#0e0e14] p-4 rounded-xl border border-zinc-800 font-mono text-xs space-y-1 text-zinc-300">
            <div>CARRIER: Verizon PLMN=310410 CELLID=15606</div>
            <div>CARRIER: AT&amp;T PLMN=310410 CELLID=15607</div>
            <div className="text-red-400 font-bold">UNAUTHORIZED-TEST-NETWORK PLMN=00101 CELLID=92058</div>
          </div>
        </section>

        <section id="rt-imsi" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            02. Tracking the Compromised Handset
          </h3>
          <CodeBox title="Identify Victim by CELLID 92058" code={rtVictim} />
          <p className="text-sm text-zinc-300">
            Host <code className="text-amber-300">10.100.50.122</code> registered with <code className="text-cyan-300">MobileDevice/1.0 (IMSI:310410308555787; CELL:92058)</code>.
          </p>
        </section>

        <section id="rt-stream" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            03. HTTP POST Stream Reassembly
          </h3>
          <ScreenshotCard
            src="/images/rogue_tower/stream.png"
            caption="Wireshark HTTP Stream Follow (Frames 17–22)"
            alt="Wireshark HTTP Stream Exfiltration"
          />
          <p className="text-sm text-zinc-300">
            Concatenating the 6 POST chunks across frames 17–22 yields <code className="text-emerald-400 font-mono break-all">QFFWWnZjfkxCCFJABmhbBFxUakEFQAtFb1xXVgEHAAQBRQ==</code>.
          </p>
        </section>

        <section id="rt-kpa" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            04. Known Plaintext Attack (KPA) &amp; Flag
          </h3>
          <p className="text-sm text-zinc-300">
            XORing the first 8 decoded bytes against <code className="text-cyan-300">picoCTF&#123;</code> recovers the repeating key <code className="text-amber-400 font-bold">08555787</code> (the last 8 digits of the victim&apos;s IMSI).
          </p>
          <CodeBox title="Python XOR KPA Decoder" code={rtSolver} tone="emerald" />
          <FlagCard flag="picoCTF{r0gu3_c3ll_t0w3r_dbc40831}" />
        </section>
      </article>

      {/* 02. M00NWALK2 */}
      <article id="m00nwalk2" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                OP 02 // AUDIO FORENSICS
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">300 PTS</span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-amber-400 border border-zinc-800">SSTV // STEGHIDE</span>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="m00nwalk2" challengeTitle="m00nwalk2" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            m00nwalk2: SSTV Demodulation &amp; Steghide Carving
          </h2>
        </header>

        <section id="mw2-arch" className="scroll-mt-24 space-y-3">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            01. Dual-Layer Audio Steganography
          </h3>
          <p className="text-sm text-zinc-300">
            Demodulating <code className="text-white">message.wav</code> yields only the decoy image from m00nwalk 1 (<code className="text-zinc-400">result.png</code>). The real flag is encrypted inside the WAV PCM sample LSBs using <code className="text-amber-300">steghide</code>, while <code className="text-white">clue1.wav</code>, <code className="text-white">clue2.wav</code>, and <code className="text-white">clue3.wav</code> carry the passphrase and tool hint as SSTV images.
          </p>
        </section>

        <section id="mw2-sstv" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            02. Demodulating Clues 1–3 via SSTV
          </h3>
          <CodeBox title="SSTV Demodulation Commands" code={mw2Sstv} tone="amber" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ScreenshotCard src="/images/m00nwalk2/clue1.png" caption="Clue 1: Passphrase hidden_stegosaurus" alt="Clue 1 SSTV" />
            <ScreenshotCard src="/images/m00nwalk2/clue2.png" caption="Clue 2: Kali Motto" alt="Clue 2 SSTV" />
            <ScreenshotCard src="/images/m00nwalk2/clue3.png" caption="Clue 3: FutureBoy / steghide" alt="Clue 3 SSTV" />
          </div>
          <ScreenshotCard src="/images/m00nwalk2/result.png" caption="Decoy SSTV Image from message.wav" alt="Decoy SSTV image" />
        </section>

        <section id="mw2-steghide" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            03. Extracting Hidden Payload with Steghide
          </h3>
          <CodeBox title="steghide Extraction" code={mw2Steghide} tone="emerald" />
          <FlagCard flag="picoCTF{the_answer_lies_hidden_in_plain_sight}" />
        </section>
      </article>

      {/* 03. WEBNET0 */}
      <article id="webnet0" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                OP 03 // TLS DECRYPTION
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">350 PTS</span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-amber-400 border border-zinc-800">RSA PRIVATE KEY</span>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="webnet0" challengeTitle="WebNet0" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            WebNet0: Decrypting HTTPS Traffic with RSA Private Keys
          </h2>
        </header>

        <section id="wn-rsa" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            01. Importing picopico.key into Wireshark RSA Keys
          </h3>
          <p className="text-sm text-zinc-300">
            Because the server uses static RSA key exchange rather than ephemeral Diffie-Hellman (PFS), adding <code className="text-white">picopico.key</code> under <strong>Edit &rarr; Preferences &rarr; Protocols &rarr; TLS &rarr; RSA Keys</strong> decrypts every HTTPS packet.
          </p>
          <ScreenshotCard
            src="/images/webnet0/wireshark_rsa_import.png"
            caption="Wireshark Preferences -> TLS -> RSA Keys Configuration"
            alt="Wireshark RSA Keys window"
          />
        </section>

        <section id="wn-http" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            02. Inspecting Decrypted HTTP Response Headers
          </h3>
          <ScreenshotCard
            src="/images/webnet0/decrypted_http_stream.png"
            caption="Decrypted HTTP Packets Appearing After Reload (Ctrl+R)"
            alt="Decrypted HTTP packets"
          />
          <ScreenshotCard
            src="/images/webnet0/packet_32_highlight.png"
            caption="Packet 32 — HTTP/1.1 200 OK"
            alt="Packet 32 HTTP 200 OK"
          />
          <ScreenshotCard
            src="/images/webnet0/http_flag_header.png"
            caption="Custom HTTP Header Pico-Flag in Packet Tree"
            alt="Pico-Flag HTTP header"
          />
        </section>

        <section id="wn-cli" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            03. Fast Terminal Extraction via tshark
          </h3>
          <CodeBox title="Windows PowerShell tshark Filter" code={wnTsharkPs} />
          <CodeBox title="Linux / macOS tshark Filter" code={wnTsharkLinux} />
          <ScreenshotCard
            src="/images/webnet0/tshark_cli_grep.png"
            caption="tshark Extracting Cleartext Pico-Flag Header"
            alt="tshark CLI output"
          />
          <FlagCard flag="picoCTF{nongshim.shrimp.crackers}" />
        </section>
      </article>

      {/* 04. B1G_MAC */}
      <article id="b1g-mac" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                OP 04 // ANTI-FORENSICS &amp; RE
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">350 PTS</span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-cyan-400 border border-zinc-800">WINDBG EIP HIJACK</span>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="b1g-mac" challengeTitle="B1g_Mac" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            B1g_Mac: Reversing NTFS Timestomping &amp; WinDbg EIP Hijacking
          </h2>
        </header>

        <section id="bm-zip" className="scroll-mt-24 space-y-3">
          <h3 className="text-xl font-bold text-amber-400 font-[family-name:var(--font-share-tech)]">
            01. File Preparation &amp; The 7-Zip Trap
          </h3>
          <p className="text-sm text-zinc-300">
            Extracting <code className="text-white">b1g_mac.zip</code> with Windows Explorer resets file modification timestamps and destroys the encoded payload. Using <strong>7-Zip</strong> preserves the original 64-bit NTFS <code className="text-white">FILETIME</code> stored in PKWARE Extra Field <code className="text-amber-300">0x000A</code>.
          </p>
        </section>

        <section id="bm-ghidra" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-amber-400 font-[family-name:var(--font-share-tech)]">
            02. Finding the Unreferenced Decode Routine in Ghidra
          </h3>
          <p className="text-sm text-zinc-300">
            Inspecting <code className="text-white">main.exe</code> in Ghidra shows <code className="text-cyan-300">_listdir</code> accepts mode <code className="text-white">0</code> (encode) or <code className="text-emerald-400">1</code> (decode). An uncalled function at <code className="text-amber-400">main+0x1afe</code> invokes the decoder directly.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ScreenshotCard src="/images/b1g_mac/ghidra_symbol_tree.png" caption="Ghidra Symbol Tree (_listdir)" alt="Ghidra Symbol Tree" />
            <ScreenshotCard src="/images/b1g_mac/ghidra_call_listdir.png" caption="Disassembly at 00401cb7 CALL _listdir" alt="Ghidra Disassembly" />
          </div>
        </section>

        <section id="bm-windbg" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-amber-400 font-[family-name:var(--font-share-tech)]">
            03. WinDbg EIP Hijack &amp; Alternative Python Extra-Field Parser
          </h3>
          <CodeBox title="WinDbg Breakpoint + EIP Redirect" code={bmWindbg} tone="amber" />
          <ScreenshotCard src="/images/b1g_mac/windbg_eip_hijack.png" caption="WinDbg Live Session Modifying EIP to main+0x1afe" alt="WinDbg EIP Hijack" />
          <ScreenshotCard src="/images/b1g_mac/decoded_flag_console.png" caption="Console Output Printing Flag" alt="Decoded flag console" />
          <CodeBox title="Alternative Cross-Platform 1-Liner (ZIP Extra 0x000A)" code={bmOneliner} />
          <FlagCard flag="picoCTF{M4cTim35!}" />
        </section>
      </article>

      {/* 05. C0RRUPT */}
      <article id="c0rrupt" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30 font-bold">
                OP 05 // FILE REPAIR
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">250 PTS</span>
              <a href="/downloads/c0rrupt_mystery" download="mystery" className="px-2.5 py-1 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30 hover:bg-purple-500/20">
                Download mystery
              </a>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="c0rrupt" challengeTitle="c0rrupt" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            c0rrupt: PNG Binary Specification &amp; Hex Reconstruction
          </h2>
        </header>

        <section id="cr-spec" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-purple-400 font-[family-name:var(--font-share-tech)]">
            01. Comparing Against a Healthy PNG Header
          </h3>
          <p className="text-sm text-zinc-300">
            Running <code className="text-purple-300">pngcheck -v mystery</code> flags header corruption at <code className="text-amber-300">0x00</code>. Comparing against a healthy PNG reveals four deliberately scrambled regions.
          </p>
          <ScreenshotCard
            src="/images/png_gradient_hex.png"
            caption="Reference Valid PNG Header in Bless Hex Editor"
            alt="Valid PNG Header in Bless Hex Editor"
          />
        </section>

        <section id="cr-fixes" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-purple-400 font-[family-name:var(--font-share-tech)]">
            02. Four Byte-Level Patches
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-sm text-zinc-300 font-mono">
            <li><strong className="text-purple-300">0x00–0x07:</strong> <code className="text-red-400">89 65 4E 34 0D 0A B0 AA</code> &rarr; <code className="text-emerald-400">89 50 4E 47 0D 0A 1A 0A</code></li>
            <li><strong className="text-purple-300">0x0C–0x0F:</strong> <code className="text-red-400">43 22 44 52 (C&quot;DR)</code> &rarr; <code className="text-emerald-400">49 48 44 52 (IHDR)</code></li>
            <li><strong className="text-purple-300">0x46–0x49:</strong> Replace stray <code className="text-red-400">AA</code> in <code className="text-zinc-200">pHYs</code> &rarr; <code className="text-emerald-400">00 00 16 25</code></li>
            <li><strong className="text-purple-300">0x53–0x5A:</strong> <code className="text-red-400">AA AA FF A5 AB 44 45 54</code> &rarr; <code className="text-emerald-400">00 03 18 51 49 44 41 54 (IDAT = 202,833 B)</code></li>
          </ul>
          <CodeBox title="repair_c0rrupt.py" code={crSolver} tone="purple" />
        </section>

        <section id="cr-solver" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-purple-400 font-[family-name:var(--font-share-tech)]">
            03. Repaired Evidence &amp; Flag
          </h3>
          <ScreenshotCard
            src="/images/pico_c0rrupt_fixed.png"
            caption="Restored Image (fixed.png)"
            alt="c0rrupt Restored Image"
          />
          <FlagCard flag="picoCTF{c0rrupt10n_15_n3v3r_50_b4d_534e7cb8}" />
        </section>
      </article>

      {/* 06. LIKE1000 */}
      <article id="like1000" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                OP 06 // ARCHIVE AUTOMATION
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">250 PTS</span>
              <a href="/downloads/like1000_solve.py" download="solve.py" className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20">
                Download solve.py
              </a>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="like1000" challengeTitle="like1000" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            like1000: Automated Recursive TAR Decompression
          </h2>
        </header>

        <section id="lk-loops" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-amber-400 font-[family-name:var(--font-share-tech)]">
            01. Unpacking 1,000 Nested POSIX TARs with In-Flight Cleanup
          </h3>
          <p className="text-sm text-zinc-300">
            Removing each unpacked archive (<code className="text-amber-300">os.remove(tar_name)</code>) during traversal prevents disk bloat across 1,000 iterations (<code className="text-white">1000.tar</code> down to <code className="text-white">1.tar</code>) until <code className="text-emerald-400">flag.png</code> drops out.
          </p>
          <CodeBox title="solve.py" code={lkSolver} tone="amber" />
        </section>

        <section id="lk-flag" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-amber-400 font-[family-name:var(--font-share-tech)]">
            02. Extracted Flag Image (flag.png)
          </h3>
          <ScreenshotCard
            src="/images/pico_like1000_flag.png"
            caption="Final Extracted flag.png from Layer 1"
            alt="like1000 Flag Image"
          />
          <FlagCard flag="picoCTF{l0t5_0f_tar5}" />
        </section>
      </article>

      {/* 07. SHARK ON WIRE 2 */}
      <article id="shark-on-wire-2" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                OP 07 // NETWORK STEGO
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">300 PTS</span>
              <a href="/downloads/shark_on_wire_2_capture.pcap" download="capture.pcap" className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20">
                Download capture.pcap
              </a>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="shark-on-wire-2" challengeTitle="Shark on Wire 2" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            Shark on Wire 2: UDP Source Port Covert Channel
          </h2>
        </header>

        <section id="sw2-decoy" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-emerald-400 font-[family-name:var(--font-share-tech)]">
            01. Stream 6 Decoy vs. Start/End Sentinels
          </h3>
          <ScreenshotCard
            src="/images/pico_shark_stream6.png"
            caption="Trap Alert: Decoy Flag in UDP Stream 6 (ico{N0t_a_fLag})"
            alt="Decoy Flag in UDP Stream 6"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ScreenshotCard src="/images/shark_on_wire_2/wireshark_stream32_start.png" caption="Stream 32 — 'start' Sentinel" alt="Stream 32 start" />
            <ScreenshotCard src="/images/shark_on_wire_2/wireshark_stream60_end.png" caption="Stream 60 — 'end' Sentinel" alt="Stream 60 end" />
          </div>
        </section>

        <section id="sw2-port22" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-emerald-400 font-[family-name:var(--font-share-tech)]">
            02. Anomalous UDP Packets Targeting Port 22
          </h3>
          <p className="text-sm text-zinc-300">
            SSH runs over TCP, never UDP. Filtering <code className="text-emerald-400">udp.dstport == 22</code> exposes 35 packets whose filler payload (<code className="text-zinc-200">aaaaa</code>) masks ASCII bytes encoded as <code className="text-amber-300">udp.srcport = 5000 + ASCII</code>.
          </p>
          <ScreenshotCard
            src="/images/shark_on_wire_2/wireshark_port22_covert_channels.png"
            caption="UDP Port 22 Covert Channel with Source Ports 5112, 5105, 5099..."
            alt="Wireshark packet list port 22"
          />
        </section>

        <section id="sw2-decode" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-emerald-400 font-[family-name:var(--font-share-tech)]">
            03. Decimal Decoding &amp; Automated Extraction
          </h3>
          <ScreenshotCard
            src="/images/shark_on_wire_2/decimal_ascii_flag_decode.png"
            caption="Converting (srcport - 5000) Decimal Bytes to ASCII"
            alt="Decimal to ASCII decode"
          />
          <CodeBox title="Windows PowerShell tshark One-Liner" code={sw2Ps} tone="cyan" />
          <CodeBox title="Pure Python PCAP Parser (No Dependencies)" code={sw2Py} tone="emerald" />
          <FlagCard flag="picoCTF{p1LLf3r3d_data_v1a_st3g0}" />
        </section>
      </article>

      {/* 08. WHAT LIES WITHIN */}
      <article id="what-lies-within" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                OP 08 // STEGANOGRAPHY
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">150 PTS</span>
              <a href="/downloads/buildings.png" download="buildings.png" className="px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20">
                Download buildings.png
              </a>
            </div>
            <ShareChallengeButton basePath="/ctfs/picoctf" challengeId="what-lies-within" challengeTitle="What Lies Within" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            What Lies Within: RGB LSB Bitplane Extraction
          </h2>
        </header>

        <section id="wlw-zsteg" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            01. Bitplane Scanning with zsteg / StegoToolkit
          </h3>
          <p className="text-sm text-zinc-300">
            Scanning <code className="text-white">buildings.png</code> across RGB bitplane permutations immediately flags <code className="text-emerald-400">b1,rgb,lsb,xy</code>.
          </p>
          <ScreenshotCard
            src="/images/stegotoolkit_zsteg_scan.png"
            caption="StegoToolkit (zsteg) Scan Detecting Cleartext Flag in b1,rgb,lsb,xy"
            alt="StegoToolkit zsteg Online scan results"
          />
        </section>

        <section id="wlw-python" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            02. Python PIL Bitstream Reassembly &amp; Flag
          </h3>
          <CodeBox title="lsb_extract.py (PIL RGB Bitplane Reader)" code={wlwPy} />
          <FlagCard flag="picoCTF{h1d1ng_1n_th3_b1t5}" />
        </section>
      </article>
    </CtfDossierShell>
  );
}
