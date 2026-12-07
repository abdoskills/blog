"use client";

import CtfDossierShell, {
  ScreenshotCard,
  CodeBox,
  ShareChallengeButton,
  FlagCard,
} from "@/components/CtfDossierShell";

export default function SunshineCtfPage() {
  const challenges = [
    {
      id: "welcome-call",
      num: "01",
      title: "Welcome Call!",
      category: "Network Forensics",
      points: "100 PTS",
      badge: "VOIP // RTP AUDIO",
      tagline: "VoIP Telephony Forensics & Audio Backmasking",
      flag: "sun{thankyouforplaying}",
      sections: [
        { id: "wc-recon", title: "01. Traffic Inspection & Hierarchy" },
        { id: "wc-sip", title: "02. SIP Handshake Analysis" },
        { id: "wc-rtp", title: "03. Extracting RTP Audio" },
        { id: "wc-reverse", title: "04. Reversing Backmasking & Flag" },
      ],
    },
    {
      id: "u-cut-me-off",
      num: "02",
      title: "u cut me off",
      category: "Steganography",
      points: "150 PTS",
      badge: "PNG // IHDR REPAIR",
      tagline: "PNG IHDR Height Tampering & CRC32 Repair",
      flag: "sun{totallyoriginalchallengeidea}",
      sections: [
        { id: "cut-overview", title: "01. PNG Structure & Tampering" },
        { id: "cut-scanlines", title: "02. IDAT Scanline Derivation" },
        { id: "cut-hex", title: "03. Hex Modification & CRC32" },
        { id: "cut-flag", title: "04. Recovered Flag Image" },
      ],
    },
    {
      id: "nas-coal",
      num: "03",
      title: "NAS coal",
      category: "Malware Analysis",
      points: "425 PTS",
      badge: "PPTM // OLEVBA MACRO",
      tagline: "PPTM Macro Forensics & PowerShell Base64 Deobfuscation",
      flag: "sun{yup_issa_gem}",
      sections: [
        { id: "coal-overview", title: "01. PPTM Packaging Overview" },
        { id: "coal-olevba", title: "02. Forensic Extraction with olevba" },
        { id: "coal-pwsh", title: "03. Decoding EncodedCommand" },
        { id: "coal-flag", title: "04. Flag Captured" },
      ],
    },
  ];

  const welcomeExtractScript = `from scapy.all import rdpcap, UDP
import audioop, wave

packets = rdpcap('welcomecall.pcap')
rtp_packets = []

for pkt in packets:
    if UDP in pkt and (pkt[UDP].dport == 4002 or pkt[UDP].sport == 4000):
        payload = bytes(pkt[UDP].payload)
        if len(payload) > 12 and (payload[0] >> 6) == 2:
            seq = int.from_bytes(payload[2:4], 'big')
            cc = payload[0] & 0x0F
            rtp_packets.append((seq, payload[12 + cc * 4:]))

rtp_packets.sort(key=lambda x: x[0])
raw_audio = b''.join([data for seq, data in rtp_packets])

# Convert G.711 mu-law into 16-bit linear PCM WAV
pcm_data = audioop.ulaw2lin(raw_audio, 2)

with wave.open('call.wav', 'wb') as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(8000)
    wf.writeframes(pcm_data)

print(f"Extracted {len(rtp_packets)} RTP packets -> call.wav")`;

  const cutPythonScript = `import struct, zlib

with open('hereyougo.png', 'rb') as f:
    data = bytearray(f.read())

# Correct height is 418 px (0x01A2) at offset 0x14 (byte 20)
struct.pack_into('>I', data, 20, 418)

# Recalculate CRC32 for IHDR chunk (offset 12 to 29)
new_crc = zlib.crc32(data[12:29]) & 0xFFFFFFFF
struct.pack_into('>I', data, 29, new_crc)

with open('recovered.png', 'wb') as f:
    f.write(data)

print("[+] Successfully repaired IHDR height and CRC!")`;

  const vbaCode = `Option Explicit

Public Sub RefreshCache()
    Dim encoded As String
    Dim commandLine As String
    encoded = "JABjAGEAbQBwAGEAaQBnAG4AIAA9ACAAJwBzAHUAbgB7AHkAdQBwAF8AaQBzAHMAYQBfAGcAZQBtAH0AJwANAAoAJABzAG8AdQByAGMAZQAgAD0AIAAnAGgAdAB0AHAAcwA6AC8ALwBnAGUAbQAtAGMAYQBjAGgAZQAuAGUAeABhAG0AcABsAGUALgBpAG4AdgBhAGwAaQBkAC8AYwBvAGEAbAAuAGIAaQBuACcADQAKACQAZABlAHMAdABpAG4AYQB0AGkAbwBuACAAPQAgACcAYwBvAGEAbAAuAGIAaQBuACcADQAKAFsAcABzAGMAdQBzAHQAbwBtAG8AYgBqAGUAYwB0AF0AQAB7AE8AcABlAHIAYQB0AGkAbwBuAD0AJwBkAG8AdwBuAGwAbwBhAGQAJwA7ACAAQwBhAG0AcABhAGkAZwBuAD0AJABjAGEAbQBwAGEAaQBnAG4AOwAgAFMAbwB1AHIAYwBlAD0AJABzAG8AdQByAGMAZQA7ACAARABlAHMAdABpAG4AYQB0AGkAbwBuAD0AJABkAGUAcwB0AGkAbwBuAGQAaQBvAG4AfQANAAoA"
    commandLine = "powershell.exe -NoProfile -EncodedCommand " & encoded
    Debug.Print commandLine
End Sub`;

  const pwshDecode = `$encoded = "JABjAGEAbQBwAGEAaQBnAG4AIAA9ACAAJwBzAHUAbgB7AHkAdQBwAF8AaQBzAHMAYQBfAGcAZQBtAH0AJwANAAoAJABzAG8AdQByAGMAZQAgAD0AIAAnAGgAdAB0AHAAcwA6AC8ALwBnAGUAbQAtAGMAYQBjAGgAZQAuAGUAeABhAG0AcABsAGUALgBpAG4AdgBhAGwAaQBkAC8AYwBvAGEAbAAuAGIAaQBuACcADQAKACQAZABlAHMAdABpAG4AYQB0AGkAbwBuACAAPQAgACcAYwBvAGEAbAAuAGIAaQBuACcADQAKAFsAcABzAGMAdQBzAHQAbwBtAG8AYgBqAGUAYwB0AF0AQAB7AE8AcABlAHIAYQB0AGkAbwBuAD0AJwBkAG8AdwBuAGwAbwBhAGQAJwA7ACAAQwBhAG0AcABhAGkAZwBuAD0AJABjAGEAbQBwAGEAaQBnAG4AOwAgAFMAbwB1AHIAYwBlAD0AJABzAG8AdQByAGMAZQA7ACAARABlAHMAdABpAG4AYQB0AGkAbwBuAD0AJABkAGUAcwB0AGkAbwBuAGQAaQBvAG4AfQANAAoA"
[System.Text.Encoding]::Unicode.GetString([System.Convert]::FromBase64String($encoded))`;

  const decodedOutput = `$campaign = 'sun{yup_issa_gem}'
$source = 'https://gem-cache.example.invalid/coal.bin'
$destination = 'coal.bin'
[pscustomobject]@{Operation='download'; Campaign=$campaign; Source=$source; Destination=$destination}`;

  return (
    <CtfDossierShell
      breadcrumbName="SunshineCTF 2026"
      pillText="SUNSHINECTF 2026 // DIGITAL FORENSICS DOSSIER"
      title="SunshineCTF 2026: Digital Forensics Walkthroughs"
      subtitle="Screenshot-verified digital forensics walkthroughs covering VoIP telephony SIP/RTP extraction and backmasked audio recovery, PNG IHDR height & CRC32 hex repair, and PPTM VBA macro / PowerShell UTF-16LE deobfuscation."
      stats={[
        { label: "Operations", value: "3 Operations" },
        { label: "Captured Flags", value: "3 / 3 Solved", colorClass: "text-emerald-400" },
        { label: "Total Points", value: "675 PTS", colorClass: "text-amber-400" },
        { label: "Verification", value: "Screenshot Proof", colorClass: "text-cyan-400" },
      ]}
      bannerSrc="/images/sunshine_ctf_banner.jpg"
      bannerAlt="SunshineCTF 2026 Forensics Banner"
      challenges={challenges}
    >
      {/* ===================================================================== */}
      {/* CHALLENGE 01: WELCOME CALL!                                           */}
      {/* ===================================================================== */}
      <article id="welcome-call" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                OP 01 // NETWORK FORENSICS
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                100 PTS
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-amber-400 border border-zinc-800">
                VOIP // RTP AUDIO
              </span>
            </div>
            <ShareChallengeButton basePath="/ctfs/sunshine" challengeId="welcome-call" challengeTitle="Welcome Call!" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            Welcome Call!: VoIP Telephony Forensics &amp; Audio Backmasking
          </h2>

          <div className="p-4 rounded-xl bg-black/50 border border-zinc-800 text-sm text-zinc-300 italic">
            &ldquo;Welcome to Bsides Orlando! I just got a call from the flag factory, they said they were looking for their favorite CTFer?&rdquo;
          </div>
        </header>

        <ScreenshotCard
          src="/images/sunshine/welcome_voip.png"
          caption="Wireshark VoIP Calls Dialog & Audio Stream Player"
          alt="VoIP Stream Analysis in Wireshark"
        />

        <section id="wc-recon" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            01. Initial Reconnaissance &amp; Traffic Inspection
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            We were provided with <code className="text-cyan-300 font-mono">welcomecall.pcap</code>. Opening the capture in <strong>Wireshark</strong> and inspecting <strong>Statistics &rarr; Protocol Hierarchy</strong> reveals two protocols:
          </p>
          <ScreenshotCard
            src="/images/sunshine/welcome_hierarchy.png"
            caption="Wireshark Protocol Hierarchy (SIP + RTP)"
            alt="Wireshark Protocol Hierarchy"
          />
          <ul className="list-disc pl-6 space-y-2 text-sm text-zinc-400">
            <li><strong className="text-zinc-200">SIP (Session Initiation Protocol):</strong> 7 signaling packets establishing and tearing down the call over UDP port 5060.</li>
            <li><strong className="text-zinc-200">RTP (Real-time Transport Protocol):</strong> 778 packets transmitting the digitized voice payload over dynamic UDP ports.</li>
          </ul>
        </section>

        <section id="wc-sip" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            02. Analyzing the SIP Handshake
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Filtering with <code className="text-cyan-300 font-mono">sip</code> shows the call signaling between caller <code className="text-zinc-200">192.0.2.10</code> and receiver <code className="text-zinc-200">192.0.2.20</code>:
          </p>
          <ScreenshotCard
            src="/images/sunshine/welcome_sip.png"
            caption="SIP Call Flow in Wireshark"
            alt="SIP Call Flow in Wireshark"
          />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse border border-zinc-800 bg-[#0d0d12] rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-zinc-900/80 text-zinc-400 border-b border-zinc-800">
                  <th className="p-3">Frame</th>
                  <th className="p-3">Source IP</th>
                  <th className="p-3">Destination IP</th>
                  <th className="p-3">SIP Method</th>
                  <th className="p-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                <tr><td className="p-3">1</td><td className="p-3">192.0.2.10</td><td className="p-3">192.0.2.20</td><td className="p-3 text-cyan-400">INVITE</td><td className="p-3">Call initiated to sip:board</td></tr>
                <tr><td className="p-3">2</td><td className="p-3">192.0.2.20</td><td className="p-3">192.0.2.10</td><td className="p-3 text-amber-400">100 Trying</td><td className="p-3">Call progressing</td></tr>
                <tr><td className="p-3">3</td><td className="p-3">192.0.2.20</td><td className="p-3">192.0.2.10</td><td className="p-3 text-blue-400">180 Ringing</td><td className="p-3">Endpoint ringing</td></tr>
                <tr><td className="p-3">4</td><td className="p-3">192.0.2.20</td><td className="p-3">192.0.2.10</td><td className="p-3 text-emerald-400">200 OK</td><td className="p-3">Call accepted</td></tr>
                <tr><td className="p-3">5</td><td className="p-3">192.0.2.10</td><td className="p-3">192.0.2.20</td><td className="p-3 text-purple-400">ACK</td><td className="p-3">Handshake completed</td></tr>
                <tr><td className="p-3">784</td><td className="p-3">192.0.2.10</td><td className="p-3">192.0.2.20</td><td className="p-3 text-rose-400">BYE</td><td className="p-3">Call terminated after ~16s</td></tr>
                <tr><td className="p-3">785</td><td className="p-3">192.0.2.20</td><td className="p-3">192.0.2.10</td><td className="p-3 text-emerald-400">200 OK</td><td className="p-3">Teardown acknowledged</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-zinc-400">
            The SDP payload confirms <code className="text-zinc-200">G.711 &mu;-law (PCMU)</code> audio sampled at 8000 Hz with 20 ms frames (160 bytes per frame).
          </p>
        </section>

        <section id="wc-rtp" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            03. Extracting the RTP Audio Stream
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            In Wireshark, open <strong>Telephony &rarr; VoIP Calls</strong>, select the call (<code className="text-zinc-200">anon &rarr; board</code>), and click <strong>Play Streams</strong> or export to <code className="text-zinc-200">call.wav</code>. Optionally extract directly with Scapy:
          </p>
          <CodeBox title="extract_rtp.py (Scapy G.711 -> WAV)" code={welcomeExtractScript} />
        </section>

        <section id="wc-reverse" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-cyan-400 font-[family-name:var(--font-share-tech)]">
            04. Reversing the Backmasking &amp; Flag Recovery
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Loading <code className="text-zinc-200">call.wav</code> in <strong>Audacity</strong>, pressing <code className="text-zinc-200">Ctrl + A</code>, and running <strong>Effect &rarr; Reverse</strong> reveals clear spoken English:
          </p>
          <div className="bg-[#0b1418] border-l-4 border-cyan-500 p-4 rounded-r-xl text-sm text-zinc-300 italic">
            &ldquo;Welcome to BSides Orlando. The flag that you are looking for is sun with a left curly bracket. Thank you for playing. Right curly bracket. All lowercase no spaces. Thank you and have a good one.&rdquo;
          </div>
          <FlagCard flag="sun{thankyouforplaying}" note="Recovered from reversed G.711 PCMU VoIP RTP stream." />
        </section>
      </article>

      {/* ===================================================================== */}
      {/* CHALLENGE 02: U CUT ME OFF                                            */}
      {/* ===================================================================== */}
      <article id="u-cut-me-off" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-pink-500/15 text-pink-300 border border-pink-500/30 font-bold">
                OP 02 // IMAGE STEGANOGRAPHY
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                150 PTS
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-emerald-400 border border-zinc-800">
                PNG // IHDR REPAIR
              </span>
            </div>
            <ShareChallengeButton basePath="/ctfs/sunshine" challengeId="u-cut-me-off" challengeTitle="u cut me off" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            u cut me off: PNG IHDR Height Tampering &amp; CRC32 Repair
          </h2>
        </header>

        <section id="cut-overview" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-pink-400 font-[family-name:var(--font-share-tech)]">
            01. Challenge Overview &amp; PNG Structure
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            We received <code className="text-pink-300 font-mono">hereyougo.png</code>, a Discord chat screenshot whose bottom input box is visibly sliced off — a textbook indicator of <strong>IHDR height tampering</strong> where the header declares fewer pixel rows than exist inside the compressed <code className="text-zinc-200">IDAT</code> chunk.
          </p>
          <ScreenshotCard
            src="/images/sunshine/hereyougo.png"
            caption="ORIGINAL FILE: hereyougo.png (492 x 382 px — Truncated at Bottom)"
            alt="Original cropped hereyougo.png showing truncated message input"
          />
        </section>

        <section id="cut-scanlines" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-pink-400 font-[family-name:var(--font-share-tech)]">
            02. Scanline Derivation from Decompressed IDAT
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            For a non-interlaced 8-bit RGBA PNG (width 492 px), every scanline has 1 filter byte plus 4 bytes per pixel:
          </p>
          <div className="bg-[#0e0e13] border border-zinc-800 p-4 rounded-xl font-mono text-xs sm:text-sm text-zinc-300 space-y-1">
            <div>Bytes per scanline = 1 + (492 &times; 4) = 1,969 bytes</div>
            <div>Total decompressed IDAT bytes = 823,042 bytes</div>
            <div>Actual rows = 823,042 / 1,969 = <span className="text-emerald-400 font-bold">418 rows (0x01A2)</span> vs declared 382 rows (0x017E)</div>
          </div>
        </section>

        <section id="cut-hex" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-pink-400 font-[family-name:var(--font-share-tech)]">
            03. Hex Modification &amp; CRC32 Patching
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse border border-zinc-800 bg-[#0d0d12] rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-zinc-900/80 text-zinc-400 border-b border-zinc-800">
                  <th className="p-3">Field</th>
                  <th className="p-3">Offset</th>
                  <th className="p-3">Original Hex</th>
                  <th className="p-3">Patched Hex</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                <tr>
                  <td className="p-3 font-bold text-white">Height</td>
                  <td className="p-3">0x14 - 0x17</td>
                  <td className="p-3 text-rose-400">00 00 01 7E (382)</td>
                  <td className="p-3 text-emerald-400">00 00 01 A2 (418)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">IHDR CRC32</td>
                  <td className="p-3">0x1D - 0x20</td>
                  <td className="p-3 text-rose-400">40 84 29 28</td>
                  <td className="p-3 text-emerald-400">25 78 F5 7C</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBox title="repair_png.py (Patch IHDR Height + CRC32)" code={cutPythonScript} tone="purple" />
        </section>

        <section id="cut-flag" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-pink-400 font-[family-name:var(--font-share-tech)]">
            04. Recovered PNG &amp; Flag
          </h3>
          <ScreenshotCard
            src="/images/sunshine/recovered_flag.png"
            caption="RECOVERED FILE: 492 x 418 px (+36 Hidden Rows Restored)"
            alt="Repaired PNG showing the uncropped flag in the Discord chat prompt"
          />
          <FlagCard flag="sun{totallyoriginalchallengeidea}" note="Revealed in the restored bottom Discord chat bar." />
        </section>
      </article>

      {/* ===================================================================== */}
      {/* CHALLENGE 03: NAS COAL                                                */}
      {/* ===================================================================== */}
      <article id="nas-coal" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#090b10]/95 border border-zinc-800/90 shadow-2xl space-y-8">
        <header className="space-y-4 border-b border-zinc-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                OP 03 // MALWARE ANALYSIS
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                425 PTS
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-cyan-400 border border-zinc-800">
                PPTM // OLEVBA MACRO
              </span>
            </div>
            <ShareChallengeButton basePath="/ctfs/sunshine" challengeId="nas-coal" challengeTitle="NAS coal" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-white font-[family-name:var(--font-share-tech)]">
            NAS coal: PPTM Macro Forensics &amp; PowerShell Base64 Deobfuscation
          </h2>

          <div className="p-4 rounded-xl bg-black/50 border border-zinc-800 text-sm text-zinc-300 italic">
            &ldquo;someone put coal in my gem collection :^(&rdquo;
          </div>
        </header>

        <section id="coal-overview" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-emerald-400 font-[family-name:var(--font-share-tech)]">
            01. Challenge Overview
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            The target file <code className="text-emerald-300 font-mono">gem_collection.pptm</code> is an OpenXML PowerPoint presentation containing an embedded OLE binary (<code className="text-emerald-300 font-mono">ppt/vbaProject.bin</code>) with compiled VBA macros.
          </p>
        </section>

        <section id="coal-olevba" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-emerald-400 font-[family-name:var(--font-share-tech)]">
            02. Static Macro Extraction with olevba
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Running <code className="text-emerald-300 font-mono">olevba gem_collection.pptm</code> extracts <code className="text-white font-mono">MediaCache.bas</code> safely without opening PowerPoint:
          </p>
          <ScreenshotCard
            src="/images/sunshine/nas_coal_olevba.png"
            caption="olevba Extracting MediaCache.bas & Flagging PowerShell EncodedCommand"
            alt="olevba macro extraction output"
          />
          <CodeBox title="MediaCache.bas — Extracted VBA Macro" code={vbaCode} tone="emerald" />
        </section>

        <section id="coal-pwsh" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-emerald-400 font-[family-name:var(--font-share-tech)]">
            03. Decoding the UTF-16LE Base64 PowerShell Payload
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            PowerShell <code className="text-zinc-200 font-mono">-EncodedCommand</code> strings are Base64-encoded UTF-16LE bytes. Decoding via PowerShell or CyberChef exposes the plaintext campaign payload:
          </p>
          <CodeBox title="PowerShell UTF-16LE Decoder" code={pwshDecode} tone="cyan" />
          <ScreenshotCard
            src="/images/sunshine/nas_coal_decode.png"
            caption="CyberChef: From Base64 -> Decode text (UTF-16LE)"
            alt="CyberChef decoding Base64 to UTF-16LE text"
          />
          <CodeBox title="Decoded PowerShell Output" code={decodedOutput} tone="emerald" />
        </section>

        <section id="coal-flag" className="scroll-mt-24 space-y-4">
          <h3 className="text-xl font-bold text-emerald-400 font-[family-name:var(--font-share-tech)]">
            04. Flag Captured
          </h3>
          <FlagCard flag="sun{yup_issa_gem}" note="Extracted from decoded $campaign variable inside MediaCache.bas." />
        </section>
      </article>
    </CtfDossierShell>
  );
}
