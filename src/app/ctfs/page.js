"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function CtfsHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("ALL");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const challenges = [
    // --- NahamCon CTF 2026 ---
    {
      title: "NahamCon CTF: Complete Forensics Operational Dossier",
      slug: "nahamcon",
      href: "/ctfs/nahamcon",
      platform: "NahamCon CTF",
      category: "Multi-Track CTF",
      points: "4 OPS // 100% SOLVED",
      tagline: "AI Agent Telemetry, Audio Spectrogram, MP4 Freelist & RDP Cache",
      description: "Comprehensive DFIR breakdown of all 4 solved forensics operations: AI agent memory forensics & prompt injection auditing (AETHERTRACE), high-frequency audio spectrography & 5-bit Baconian decoding (Glass Harmonic), QuickTime MP4 mvhd atom freelist slack space carving (Dead Air), and Python game reversing, book cipher decryption & RDP bitmap cache forensics (NEETRhythm).",
      image: "/images/nahamcon_ctf_banner.jpg",
      tags: ["NahamCon CTF", "AI Forensics", "Audio Spectrogram", "MP4 Forensics", "Slack Space", "RDP Cache", "BIP-39", "HD Wallet"],
      time: "4 Writeups"
    },
    
    // --- Spooky CTF 2026 (NJIT) ---
    {
      title: "Spooky CTF: Complete Forensics Operational Dossier",
      slug: "spooky",
      href: "/ctfs/spooky",
      platform: "Spooky CTF",
      category: "Multi-Track CTF",
      points: "8 OPS // 4,283 PTS",
      tagline: "Linux LiME Memory, PCAP Telemetry, VirusTotal Threat Intel & Stego",
      description: "Exhaustive breakdown of 8 forensics operations: Linux kernel LiME memory DMA carving, UVC webcam frame recovery, Wireshark port 8080 TCP stream following, NTLM hash cracking, Red Plane 0 LSB stego, Base64 web log tokens, tripartite PNG chunk surgery, and appended PKZIP carving.",
      image: "/images/spooky_ctf_banner.jpg",
      tags: ["Spooky CTF", "Volatility 3", "LiME Memory", "UVC Webcam", "Wireshark", "VirusTotal", "Steganography", "Hashcat"],
      time: "8 Writeups"
    },
    // --- DEADFACE CTF 2026 ---
    {
      title: "DEADFACE CTF: Complete Operational Dossier",
      slug: "deadface",
      href: "/ctfs/deadface",
      platform: "DEADFACE CTF",
      category: "Multi-Track CTF",
      points: "15 LABS // 25 FLAGS",
      tagline: "Network PCAP, Memory Dumps, Chrome History, MySQL & OSINT",
      description: "Comprehensive operational dossier: Wireshark C2/ICMP/VoIP exfiltration, Volatility 3 memory triage, Chrome SQLite phishing link reconstruction, Aurora Health SQL queries, Savannah compass OSINT, and LLMNR/SMB poisoning.",
      image: "/images/deadface_ctf_banner.jpg",
      tags: ["DEADFACE CTF", "Volatility 3", "PCAP Forensics", "SQLite Chrome", "SQL Injection / MySQL", "OSINT", "LLMNR / SMB"],
      time: "21 Writeups"
    },
    // --- CyberDefenders ---
    {
      title: "CyberDefenders: Complete Blue Team & DFIR Dossier",
      slug: "cyberdefenders",
      href: "/labs/cyberdefenders",
      platform: "CyberDefenders",
      category: "Multi-Track CTF",
      points: "6 LABS // 80 QUESTIONS",
      tagline: "BlackEnergy Rootkit, 3CX Supply Chain, RedLine Stealer, Linux Rootkits & PCAP Triage",
      description: "Exhaustive enterprise blue team investigations: BlackEnergy v2 kernel rootkit & memory injection triage, 3CX software supply chain compromise (Lazarus / UNC4736), RedLine Stealer threat intelligence & C2 triage, Ulysses Linux memory triage & trojaned rootkits, WireDive multi-protocol packet inspection with TLS decryption, and Apache ActiveMQ OpenWire RCE exploit analysis.",
      image: "/images/cyberdefenders_banner.png",
      tags: ["CyberDefenders", "BlackEnergy", "Supply Chain", "Lazarus", "Threat Intel", "RedLine Stealer", "VirusTotal", "Wireshark", "Volatility", "Linux DFIR", "TLS Decryption"],
      time: "6 Labs // 80 Questions"
    },
    {
      title: "BlackEnergy Lab (8 Questions)",
      slug: "cyberdefenders-blackenergy",
      href: "/labs/cyberdefenders/blackenergy",
      platform: "CyberDefenders",
      category: "Memory Forensics",
      points: "8 QUESTIONS",
      tagline: "Volatility 2, Kernel Rootkits & DLL Injection",
      description: "Memory forensics triage of a Windows XP workstation targeted with BlackEnergy v2 malware. Determining the optimal Volatility profile, isolating malicious terminated processes (rootkit.exe, cmd.exe), uncovering svchost.exe memory code injection with PAGE_EXECUTE_READWRITE permissions, tracking the str.sys kernel-mode rootkit driver, and revealing unlinked stealth DLL msxml3r.dll.",
      image: "/images/cyberdefenders/blackenergy_banner.png",
      tags: ["Volatility 2", "Memory Forensics", "BlackEnergy", "Rootkit", "Code Injection", "str.sys", "CyberDefenders"],
      time: "12 min read"
    },
    {
      title: "3CX Supply Chain Lab (9 Questions)",
      slug: "cyberdefenders-3cx-supply-chain",
      href: "/labs/cyberdefenders/3cx-supply-chain",
      platform: "CyberDefenders",
      category: "Threat Intelligence",
      points: "9 QUESTIONS",
      tagline: "Lazarus Group, DLL Side-Loading & Anti-Analysis",
      description: "Forensic threat intelligence investigation of the 3CX desktop software supply chain breach. Inspecting compromised MSI packages, tracking DLL side-loading (T1574.002) of ffmpeg.dll and d3dcompiler_47.dll, analyzing VMware sandbox evasion (T1497), reverse engineering SIGFLIP RC4 stream cipher decryption, and mapping nation-state attribution back to Lazarus Group (UNC4736).",
      image: "/images/cyberdefenders/3cx_supply_chain_banner.png",
      tags: ["Supply Chain", "Threat Intel", "Lazarus Group", "DLL Side-Loading", "VirusTotal", "VMware Evasion", "RC4", "CyberDefenders"],
      time: "12 min read"
    },
    {
      title: "Red Stealer Lab (9 Questions)",
      slug: "cyberdefenders-red-stealer",
      href: "/labs/cyberdefenders/red-stealer",
      platform: "CyberDefenders",
      category: "Threat Intelligence",
      points: "9 QUESTIONS",
      tagline: "RedLine Stealer, C2 Telemetry & VirusTotal Triage",
      description: "SOC Threat Intelligence investigation of a RedLine Stealer infection. Analyzing malicious SHA-256 hashes, VirusTotal behavioral sandboxes, MITRE ATT&CK T1005 mapping, Facebook egress checks, C2 socket IP:port extraction, MalwareBazaar YARA rules, and ADVAPI32 token privilege escalation.",
      image: "/images/cyberdefenders/red_stealer_banner.png",
      tags: ["Threat Intel", "VirusTotal", "RedLine Stealer", "C2 Infrastructure", "YARA", "MalwareBazaar", "MITRE ATT&CK", "CyberDefenders"],
      time: "10 min read"
    },
    {
      title: "WireDive Lab (35 Questions)",
      slug: "cyberdefenders-wiredive",
      href: "/labs/cyberdefenders/wiredive",
      platform: "CyberDefenders",
      category: "Network Forensics",
      points: "35 QUESTIONS",
      tagline: "Multi-Protocol PCAP Triage & TLS Decryption",
      description: "Comprehensive investigation of 5 packet capture traces: DHCP address allocations, DNS lookups, SMB share exfiltration, Linux reverse shells, enterprise Cisco infrastructure (STP, CDP, HSRP, SNMP), and decrypting HTTPS/HTTP2 via TLS master secrets.",
      image: "/images/cyberdefenders/wiredive_banner.png",
      tags: ["Wireshark", "Network Forensics", "TLS Decryption", "Cisco IOS", "HTTP/2", "SMB", "PCAP Analysis", "CyberDefenders"],
      time: "25 min read"
    },
    {
      title: "Ulysses Lab (11 Questions)",
      slug: "cyberdefenders-ulysses",
      href: "/labs/cyberdefenders/ulysses",
      platform: "CyberDefenders",
      category: "Memory Forensics",
      points: "11 QUESTIONS",
      tagline: "Exim4 RCE, Trojaned Rootkit & Memory Triage",
      description: "Deep-dive Linux intrusion investigation: SSH brute force attempts, Exim4 string-expansion RCE (CVE-2010-4344), trojaned Linux rootkits (rk.tar), Volatility volatile memory profiles, and Netcat bulk disk/RAM exfiltration.",
      image: "/images/cyberdefenders/ulysses_banner.png",
      tags: ["Linux DFIR", "Volatility", "Exim4", "CVE-2010-4344", "Rootkit Analysis", "Memory Forensics", "CyberDefenders"],
      time: "15 min read"
    },
    {
      title: "OpenWire Lab (8 Questions)",
      slug: "cyberdefenders-openwire",
      href: "/labs/cyberdefenders/openwire",
      platform: "CyberDefenders",
      category: "Network Forensics",
      points: "8 QUESTIONS",
      tagline: "Apache ActiveMQ RCE & OpenWire PCAP Triage",
      description: "Investigating Apache ActiveMQ exploitation on port 61616: tracking primary and staging C2 servers, analyzing OpenWire protocol headers, identifying dropped reverse shells, and tracing source code patches.",
      image: "/images/cyberdefenders/openwire_banner.png",
      tags: ["Wireshark", "Network Forensics", "Apache ActiveMQ", "CVE-2023-46604", "OpenWire", "PCAP Analysis", "CyberDefenders"],
      time: "8 min read"
    },
    // --- Byte Me CTF 2026 (PCCOE) ---
    {
      title: "Byte Me CTF 2026: Vormir Expedition",
      slug: "byte-me",
      href: "/ctfs/byte-me",
      platform: "Byte Me CTF 2026",
      category: "Multi-Track CTF",
      points: "8 LABS // 11 FLAGS",
      tagline: "Vormir Expedition: Memory, Audio & Algorithmic QR",
      description: "Dual-track interactive dossier: Windows x64 kernel memory dump analysis (2.77 GB), bottom-up 32bpp DIB Paint carving, and a 5-level escalation of algorithmic QR puzzle constraint solving.",
      image: "/images/byteme_ctf_banner.jpg",
      tags: ["Volatility 3", "Memory Forensics", "QR Solvers", "PCAP Carving", "Audio Forensics", "Byte Me CTF 2026"],
      time: "8 Writeups"
    },
    {
      title: "Echoes of Vormir (Mem 1-4)",
      slug: "byteme-echoes-of-vormir",
      href: "/ctfs/byte-me/forensics#echoes-of-vormir",
      platform: "Byte Me CTF 2026",
      category: "Memory Forensics",
      points: "500 PTS",
      tagline: "Windows x64 Kernel Dump & MS Paint VAD Carving",
      description: "Comprehensive investigation of a 2.77 GB Windows memory dump (soul.mem) using Volatility 3. Extracting KUSER_SHARED_DATA timestamps, hunting encoded PowerShell stagers, and carving bottom-up 32bpp DIB canvas bitmaps.",
      image: "/images/byteme_echoes_sacrifice.png",
      tags: ["Volatility 3", "Memory Forensics", "VAD DIB Carve", "Windows x64", "Byte Me CTF 2026"],
      time: "15 min read"
    },
    {
      title: "Sacrifice",
      slug: "byteme-sacrifice",
      href: "/ctfs/byte-me/forensics#sacrifice",
      platform: "Byte Me CTF 2026",
      category: "Network Forensics",
      points: "200 PTS",
      tagline: "Localhost FTP Reconstruction & JPEG Metadata Payload",
      description: "Forensic analysis of s0ul.pcap capturing an automated exfiltration pipeline over localhost FTP. Carving manifest_final_047.jpg and decoding hidden JPEG comment chunks (0xFF 0xFE).",
      image: "/images/byteme_echoes_sacrifice.png",
      tags: ["Wireshark", "FTP Carve", "PCAP Forensics", "JPEG Comment", "Byte Me CTF 2026"],
      time: "5 min read"
    },
    {
      title: "The Last Memory of Vormir",
      slug: "byteme-the-last-memory",
      href: "/ctfs/byte-me/forensics#the-last-memory-of-vormir",
      platform: "Byte Me CTF 2026",
      category: "Audio Forensics",
      points: "300 PTS",
      tagline: "Speech Reversal Transcription & Appended RIFF Carving",
      description: "Investigating memory.wav. Reversing stereo PCM audio to recover the Keeper's spoken oath via Whisper, carving trailing RIFF hex payload, and decrypting with repeated-key XOR.",
      image: "/images/byteme_memory_spec.png",
      tags: ["Audio Forensics", "Whisper", "Repeated XOR", "RIFF Carving", "Byte Me CTF 2026"],
      time: "6 min read"
    },
    {
      title: "Missions: Lost Edge & QR Puzzles",
      slug: "byteme-missions",
      href: "/ctfs/byte-me/missions",
      platform: "Byte Me CTF 2026",
      category: "Misc / QR Forensics",
      points: "5 LEVELS // 5 FLAGS",
      tagline: "5 Escalation Tiers: 3x3 to 7x7 Algorithmic Assembly",
      description: "Reconstructing scattered QR puzzle pieces across 5 escalation tiers: from 3x3 adjacency matching to 7x7 constraint satisfaction solving, rotation handling, and impostor tile filtering.",
      image: "/images/byteme_l3_montage.png",
      tags: ["Python", "OpenCV", "SAT / Backtracking", "Super-Tiles", "zxing-cpp", "Byte Me CTF 2026"],
      time: "12 min read"
    },

    // --- SunshineCTF 2026 ---
    {
      title: "Welcome Call!",
      slug: "sunshine-welcome-call",
      platform: "SunshineCTF 2026",
      category: "Network Forensics",
      points: "100 PTS",
      tagline: "VoIP Telephony Forensics & Audio Backmasking",
      description: "Inspecting SIP handshakes and G.711 mu-law SDP parameters, extracting raw RTP voice streams via Python and Wireshark, and reversing audio backmasking in Audacity to recover the flag.",
      image: "/images/sunshine_welcome_call.jpg",
      tags: ["Wireshark", "VoIP Forensics", "SIP / SDP", "RTP Streams", "Audacity", "Reverse Audio", "SunshineCTF 2026"],
      time: "5 min read"
    },
    {
      title: "u cut me off",
      slug: "sunshine-u-cut-me-off",
      platform: "SunshineCTF 2026",
      category: "Steganography",
      points: "150 PTS",
      tagline: "PNG IHDR Height Tampering & CRC32 Repair",
      description: "Forensic analysis of a cropped Discord screenshot. Calculating scanline byte counts from decompressed IDAT streams, identifying hidden image height, patching IHDR dimensions in hex, and recalculating CRC32.",
      image: "/images/sunshine_u_cut_me_off.jpg",
      tags: ["PNG Forensics", "IHDR Chunk", "CRC32", "Hex Editing", "Steganography", "SunshineCTF 2026"],
      time: "5 min read"
    },
    {
      title: "NAS coal",
      slug: "sunshine-nas-coal",
      platform: "SunshineCTF 2026",
      category: "Forensics",
      points: "425 PTS",
      tagline: "PPTM Macro Forensics & PowerShell Base64 Deobfuscation",
      description: "Forensic analysis of a malicious PowerPoint Macro-Enabled Presentation (.pptm). Extracting VBA code via olevba, analyzing MediaCache.bas, and decoding UTF-16LE Base64 PowerShell payload to recover the flag.",
      image: "/images/sunshine_nas_coal.jpg",
      tags: ["olevba", "oletools", "VBA Macros", "PowerShell", "Base64 UTF-16LE", "Malware Analysis", "SunshineCTF 2026"],
      time: "4 min read"
    },
    {
      title: "HORUS Ra",
      slug: "catctf-horus-ra",
      platform: "CAT CTF 2026",
      category: "Incident Response",
      points: "500 PTS",
      tagline: "Multi-Stage Fileless Malware DFIR & Horus Protector",
      description: "Comprehensive Incident Response investigation of a multi-stage credential stealer. Analyzing Edge browser SQLite artifacts, PowerShell Event ID 400 stagers, registry chunk reassembly via dnfile, and PCAP stream reconstruction of MoDi RAT.",
      image: "/images/catctf_horus_ra.jpg",
      tags: ["Incident Response", "DFIR", "Memory Forensics", "Registry Forensics", "dnfile / dnSpy", "Event Logs", "Horus Protector", "MoDi RAT", "PCAP Analysis", "CAT CTF 2026"],
      time: "16 min read"
    },
    {
      title: "Rogue Tower",
      slug: "picoctf-rogue-tower",
      platform: "PicoCTF",
      category: "Network Forensics",
      points: "350 PTS",
      tagline: "Cellular IMSI Catcher & KPA Decryption",
      description: "Analyzing cellular base station broadcast beacons, tracing victim IMSI registrations to an unauthorized tower, reassembling fragmented HTTP POST payloads, and executing a Known Plaintext Attack (KPA) XOR decryption.",
      image: "/images/pico_rogue_tower.jpg",
      tags: ["Wireshark", "tshark", "IMSI Catcher", "XOR Cipher", "KPA Decryption", "Cellular DFIR", "Rogue Tower", "rogue_tower", "PicoCTF 2026"],
      time: "6 min read"
    },

    // --- PicoCTF Forensics ---
    {
      title: "m00nwalk2",
      slug: "picoctf-m00nwalk2",
      platform: "PicoCTF",
      category: "Audio Forensics",
      points: "300 PTS",
      tagline: "SSTV Audio Demodulation & Steghide LSB Carving",
      description: "Decoding multi-layered radio audio signals. Demodulating Apollo-era SSTV frequency shifts to uncover steganographic clues, and extracting embedded payloads with steghide.",
      image: "/images/pico_m00nwalk2.jpg",
      tags: ["SSTV", "steghide", "Audio Forensics", "LSB Steganography", "PicoCTF 2019"],
      time: "5 min read"
    },
    {
      title: "WebNet0",
      slug: "picoctf-webnet0",
      platform: "PicoCTF",
      category: "Network Forensics",
      points: "350 PTS",
      tagline: "TLS Decryption & RSA Key Injection",
      description: "Decrypting encrypted HTTPS packet captures using a server RSA private key. Importing keys into Wireshark's cryptographic dissector and carving cleartext HTTP response headers with tshark.",
      image: "/images/pico_webnet0.jpg",
      tags: ["Wireshark", "tshark", "TLS Decryption", "RSA Private Key", "HTTP Carving"],
      time: "4 min read"
    },
    {
      title: "B1g_Mac",
      slug: "picoctf-b1g-mac",
      platform: "PicoCTF",
      category: "Anti-Forensics",
      points: "350 PTS",
      tagline: "NTFS MACB Timestomping & Zip Extra Fields",
      description: "Recovering data exfiltrated into sub-second nanosecond NTFS Modification (Mtime) timestamps. Parsing PKWARE Extra Field 0x000A, reversing MinGW directory alternation, and carving the flag.",
      image: "/images/pico_b1g_mac.jpg",
      tags: ["NTFS MACB", "Timestomping", "FILETIME", "Zip Extra 0x000A", "Python struct"],
      time: "7 min read"
    },
    {
      title: "c0rrupt",
      slug: "picoctf-c0rrupt",
      platform: "PicoCTF",
      category: "File Repair",
      points: "250 PTS",
      tagline: "PNG Specification & Hex Patching",
      description: "Fixing a broken PNG file byte-by-byte in a hex editor. Restoring missing magic headers, repairing IHDR and pHYs chunks, and calculating the exact IDAT length.",
      image: "/images/pico_c0rrupt.jpg",
      tags: ["HexEd.it / HxD", "pngcheck", "PNG Spec", "Python Bytearray"],
      time: "8 min read"
    },
    {
      title: "like1000",
      slug: "picoctf-like1000",
      platform: "PicoCTF",
      category: "Archive Forensics",
      points: "250 PTS",
      tagline: "Matryoshka Tar Bomb Decompression",
      description: "Automating the extraction of 1,000 nested TAR archives in memory using Python tarfile to reveal the embedded flag.",
      image: "/images/pico_like1000.jpg",
      tags: ["Python tarfile", "Bash One-Liner", "Archive Forensics"],
      time: "4 min read"
    },
    {
      title: "Shark on Wire 2",
      slug: "picoctf-shark-on-wire-2",
      platform: "PicoCTF",
      category: "Network Forensics",
      points: "300 PTS",
      tagline: "UDP Destination Port Stego",
      description: "Decoding covert data smuggled inside UDP destination port numbers (offset 5000) using a custom Scapy packet script.",
      image: "/images/pico_shark_on_wire_2.jpg",
      tags: ["Scapy", "Wireshark", "Port Steganography", "Covert Channel"],
      time: "6 min read"
    },
    {
      title: "What Lies Within",
      slug: "picoctf-what-lies-within",
      platform: "PicoCTF",
      category: "Steganography",
      points: "150 PTS",
      tagline: "LSB RGB Channel Extraction",
      description: "Extracting hidden text encoded in the Least Significant Bits (LSB) of an RGB image using zsteg and Python Pillow.",
      image: "/images/pico_what_lies_within.jpg",
      tags: ["zsteg", "LSB Steganography", "Pillow", "RGB Bitplanes"],
      time: "5 min read"
    },

  ];

  // Distinct Platforms with prioritized ordering
  const platforms = useMemo(() => {
    const priority = ["ALL", "CyberDefenders", "Spooky CTF", "DEADFACE CTF", "Byte Me CTF 2026", "SunshineCTF 2026", "PicoCTF"];
    const current = new Set(challenges.map((c) => c.platform));
    const result = priority.filter((p) => p === "ALL" || current.has(p));
    current.forEach((p) => {
      if (!result.includes(p)) result.push(p);
    });
    return result;
  }, [challenges]);

  const categories = useMemo(() => {
    const cats = new Set(challenges.map((c) => c.category));
    return ["ALL", ...Array.from(cats).sort()];
  }, [challenges]);

  // Filtered List
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return challenges.filter((c) => {
      const matchQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.platform.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q));

      const matchPlatform =
        selectedPlatform === "ALL" ||
        c.platform.toLowerCase() === selectedPlatform.toLowerCase() ||
        c.platform.toLowerCase().includes(selectedPlatform.toLowerCase());

      const matchCategory =
        selectedCategory === "ALL" ||
        c.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchQuery && matchPlatform && matchCategory;
    });
  }, [challenges, searchQuery, selectedPlatform, selectedCategory]);

  return (
    <div className="flex flex-col min-h-screen relative z-10 text-zinc-200 selection:bg-sky-500/30 selection:text-sky-200">
      
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow pt-6 pb-20">
        
        {/* Master Hub Header */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10 text-center">
          <div className="mb-3 inline-flex max-w-full items-center justify-center">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.3em] text-center font-bold text-zinc-400">
              NAHAMCON • SPOOKY CTF • DEADFACE CTF • BYTE ME CTF • SUNSHINECTF • PICOCTF
              <span className="animate-blink inline-block w-1.5 h-3 ml-2 align-middle bg-current"></span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-normal sm:tracking-widest font-[family-name:var(--font-silkscreen)] mb-4 break-words">
            CTF Competitions
          </h1>
          <p className="text-zinc-400 text-sm md:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            All CTF challenge solutions and operational breakdowns gathered in one place. Filter by competition, tool, or forensic category.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-[#0d0d12]/90 border border-zinc-800/90 p-4 rounded-2xl backdrop-blur-xl">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by challenge, tool, or flag..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/60 border border-zinc-800 text-white font-mono text-xs focus:outline-none theme-input transition-all"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                  aria-label="Clear search"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* CTF Competition Filter Pills */}
            <div className="flex flex-wrap gap-1.5 w-full sm:w-auto justify-start sm:justify-end">
              {platforms.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPlatform(p)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all border ${
                    selectedPlatform === p
                      ? "theme-filter-active scale-105"
                      : "theme-filter-inactive"
                  }`}
                >
                  {p === "ALL" ? "All CTFs" : p}
                </button>
              ))}
            </div>

          </div>

          {/* Category Chips Bar */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            <span className="text-zinc-500 mr-1 text-[11px] uppercase tracking-wider font-bold">Category:</span>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-2.5 py-1 rounded-lg transition-all font-mono text-xs border ${
                  selectedCategory === c
                    ? "theme-filter-active font-bold scale-105"
                    : "theme-filter-inactive"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count Header */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono theme-badge px-3 py-1 rounded-full border">
              Showing {filtered.length} of {challenges.length} Challenges
            </span>
          </div>
          {(searchQuery || selectedPlatform !== "ALL" || selectedCategory !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedPlatform("ALL");
                setSelectedCategory("ALL");
              }}
              className="text-xs font-mono theme-text hover:underline"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* All Challenge Cards Grid (Mushroom.Cat Clean Minimalist Aesthetic) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-12">
          {filtered.map((c) => {
            return (
              <Link 
                key={c.slug}
                href={c.href || `/posts/${c.slug}`} 
                className="bg-[#111114] rounded-xl flex flex-col border border-zinc-800/80 transition-all duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015] hover:shadow-[0_20px_45px_rgba(0,0,0,0.7)] hover:border-zinc-500/80 group overflow-hidden theme-card relative"
              >
                {/* Vintage CRT Phosphor Top Glow Line */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 pointer-events-none" />

                {/* Banner Image */}
                {c.image ? (
                  <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-black/60 border-b border-zinc-800/80">
                    <Image
                      src={c.image}
                      alt={c.title}
                      width={600}
                      height={340}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : null}
                
                {/* Card Body - Clean Centered Layout */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow text-center">
                  <div className="flex justify-center items-center gap-2 mb-2">
                    <p className="text-zinc-500 group-hover:text-zinc-400 transition-colors text-[11px] font-mono tracking-[0.25em] uppercase font-bold">
                      {c.platform || "FORENSICS"} {c.points ? `• ${c.points}` : ""}
                    </p>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold mb-2 transition-colors duration-300 text-zinc-100 group-hover:text-white text-center font-[family-name:var(--font-share-tech)] tracking-wide">
                    {c.title}
                  </h2>

                  <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed text-center line-clamp-2 mb-4">
                    {c.tagline || c.description}
                  </p>

                  {/* Clean Centered Minimalist Tags */}
                  <div className="mt-auto pt-3.5 border-t border-zinc-800/80 flex flex-wrap justify-center gap-1.5">
                    {c.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="bg-zinc-900/90 text-zinc-400 border border-zinc-800/90 text-[10px] font-mono px-2.5 py-0.5 rounded tracking-wider uppercase group-hover:border-zinc-700 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </main>
    </div>
  );
}
