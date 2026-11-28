"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

/* ========================================================================= */
/* SYNCHRONOUS SHA-256 HASH ENGINE                                           */
/* ========================================================================= */
function sha256(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  var mathPow = Math.pow;
  var maxWord = mathPow(2, 32);
  var lengthProperty = "length";
  var i, j;
  var result = "";
  var words = [];
  var asciiBitLength = ascii[lengthProperty] * 8;
  var hash = [];
  var k = [];
  var primeCounter = 0;

  var isComposite = {};
  for (var candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += "\x80";
  while ((ascii[lengthProperty] % 64) - 56) ascii += "\x00";
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
  words[words[lengthProperty]] = asciiBitLength | 0;

  for (j = 0; j < words[lengthProperty]; ) {
    var w = words.slice(j, (j += 16));
    var oldHash = hash;
    hash = hash.slice(0, 8);

    for (i = 0; i < 64; i++) {
      var w15 = w[i - 15], w2 = w[i - 2];
      var a = hash[0], e = hash[4];
      var temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      var temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }

    for (i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (i = 0; i < 8; i++) {
    for (j = 3; j >= 0; j--) {
      var b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

/* ========================================================================= */
/* DFIR CURRICULUM DATA                                                      */
/* ========================================================================= */
const CHALLENGES = [
  {
    id: 1,
    phase: 1,
    phaseName: "Phase 1: Foundations",
    title: "The Tampered Case File",
    category: "Hashing & Evidence Integrity",
    difficulty: "Easy",
    points: 60,
    time: "30-45 min",
    tools: ["PowerShell", "Get-FileHash", "certutil", "Compare-Object"],
    scenario: "You are the on-call forensic analyst. An officer collected evidence this morning. Later, a second copy of the case file arrived at your lab - the officer claims it is the same file, just re-printed and re-typed into the system. Before you can trust the submitted copy in court or proceed with chain-of-custody documentation, you must verify whether it matches the original record byte for byte.",
    evidenceFiles: [
      { name: "sample_evidence_original.txt", desc: "The original seized record from the crime scene" },
      { name: "sample_evidence_submitted.txt", desc: "The re-submitted copy delivered to the lab" },
      { name: "known_good_hash.txt", desc: "The lab baseline recorded SHA256 of the original" }
    ],
    commands: [
      "# PowerShell Modern Hash Check:\nGet-FileHash -LiteralPath \"evidence/sample_evidence_original.txt\" -Algorithm MD5\nGet-FileHash -LiteralPath \"evidence/sample_evidence_original.txt\" -Algorithm SHA256\n\n# Classic Windows Utility Check:\ncertutil -hashfile \"evidence/sample_evidence_submitted.txt\" MD5\n\n# Diff Inspection (Locate the exact line altered):\nCompare-Object (Get-Content sample_evidence_original.txt) (Get-Content sample_evidence_submitted.txt)"
    ],
    images: [
      { id: "IMG-01", file: "IMG-01.png", title: "certutil MD5 Execution", desc: "Running certutil -hashfile on the original case file." },
      { id: "IMG-02", file: "IMG-02.png", title: "Tamper Verdict MISMATCH", desc: "Comparing hashes side-by-side reveals cryptographic divergence." },
      { id: "IMG-03", file: "IMG-03.png", title: "Compare-Object Difference", desc: "Isolating the single modified character where the shelf number was altered." },
      { id: "IMG-04", file: "IMG-04.png", title: "Get-FileHash SHA256 Telemetry", desc: "Modern PowerShell cmdlets calculating SHA256 hash." },
      { id: "IMG-05", file: "IMG-05.png", title: "Chain of Custody Architecture", desc: "Overview poster on evidence handling and legal integrity." }
    ],
    questions: [
      {
        id: "1.1",
        text: "What is the MD5 of sample_evidence_original.txt? (32 hex characters)",
        points: 10,
        answerHash: ["6aba44ffef3f47b26be9b0ae32fcedb476cf3fb19910e97757eb2b672fef51ec"],
        hint: "Run: certutil -hashfile sample_evidence_original.txt MD5 or Get-FileHash -Algorithm MD5"
      },
      {
        id: "1.2",
        text: "What is the MD5 of sample_evidence_submitted.txt? (32 hex characters)",
        points: 10,
        answerHash: ["eabcf068e40fbf2766e64244089fed65349663095d14510457200b7881861e59"],
        hint: "Execute the same command against sample_evidence_submitted.txt"
      },
      {
        id: "1.3",
        text: "What is the SHA256 of the ORIGINAL file? (64 hex characters)",
        points: 10,
        answerHash: ["9d554c8a58f35864c499b60281dbf0c5e3ad609227e668db6063af32f0270629"],
        hint: "Run: Get-FileHash -LiteralPath sample_evidence_original.txt -Algorithm SHA256"
      },
      {
        id: "1.4",
        text: "Do the two files have identical hashes? (yes/no)",
        points: 10,
        answerHash: ["9390298f3fb0c5b160498935d79cb139aef28e1c47358b4bbba61862b9c26e59"],
        hint: "Compare the MD5 and SHA256 strings character by character."
      },
      {
        id: "1.5",
        text: "The tampered copy claims evidence was moved to shelf number...? (one digit)",
        points: 10,
        answerHash: ["ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d"],
        hint: "Use Compare-Object or open both files side-by-side to find the altered shelf number."
      },
      {
        id: "1.6",
        text: "Verdict: the submitted copy is authentic or tampered? (one word)",
        points: 10,
        answerHash: ["d121be3103007b41edf96f8262925f8c7d61894afe9a041843b631f69445bc57"],
        hint: "The cryptographic hashes have rendered the verdict."
      }
    ]
  },
  {
    id: 2,
    phase: 1,
    phaseName: "Phase 1: Foundations",
    title: "First Image",
    category: "Forensic Imaging & Verification",
    difficulty: "Easy",
    points: 40,
    time: "1-2 hours",
    tools: ["FTK Imager", "PowerShell", "Get-FileHash"],
    scenario: "You are handed a physical USB storage drive seized from a suspect. Golden rule of digital forensics: analysts NEVER examine original physical evidence directly. The physical media must be imaged using write-blocking hardware or forensic acquisition software, documented, verified against an acquisition hash, and safely bagged in the evidence repository while analysis occurs exclusively on forensic copies.",
    evidenceFiles: [
      { name: "Seized USB Drive / VHD", desc: "Physical storage media targeted for bit-stream acquisition" },
      { name: "image.dd / image.E01", desc: "Forensic bit-stream container generated during imaging" }
    ],
    commands: [
      "# Hash your .dd or .E01 image independently:\nGet-FileHash -LiteralPath \"C:\\cases\\evidence_image.dd\" -Algorithm MD5\nGet-FileHash -LiteralPath \"C:\\cases\\evidence_image.E01\" -Algorithm SHA256"
    ],
    images: [
      { id: "IMG-06", file: "IMG-06.png", title: "FTK Imager Main Interface", desc: "Navigating the Evidence Tree and Hexadecimal Viewer." },
      { id: "IMG-07", file: "IMG-07.png", title: "Create Disk Image Wizard", desc: "Configuring raw (dd) and E01 image destinations and case metadata." },
      { id: "IMG-08", file: "IMG-08.png", title: "End-of-Imaging Hash Report", desc: "Comparing reported acquisition hash against verified image hash." },
      { id: "IMG-09", file: "IMG-09.png", title: "dd vs E01 Format Comparison", desc: "Raw bit-stream vs Expert Witness Format container features." }
    ],
    questions: [
      {
        id: "2.1",
        text: "Which image format embeds case metadata + compression + CRC? (dd or e01)",
        points: 10,
        answerHash: ["5680c373a7a51a8e887876c4b0eea411c3e8b6a04b9b613d17150f3cfa2ae9ae"],
        hint: "The industry-standard Expert Witness Format used by major forensic suites."
      },
      {
        id: "2.2",
        text: "Which format is a raw bit-for-bit copy with no metadata? (dd or e01)",
        points: 10,
        answerHash: ["9b7ecc6eeb83abf9ade10fe38865df4499be3568dcc507ae2ec3b44989cb0093"],
        hint: "The simplest raw sector-by-sector clone format originating from Unix."
      },
      {
        id: "2.3",
        text: "What free tool did you use to create the image? (two words)",
        points: 10,
        answerHash: [
          "885e37788239ae954a458d23bb2dc0da35a33f71fccc05812af015e72230ac8c",
          "885e37788239ae954a458d23bb2dc0da35a33f71fccc05812af015e72230ac8"
        ],
        hint: "Exterro develops this free industry-standard imaging application."
      },
      {
        id: "2.4",
        text: "What must match between acquisition and your own verification to prove integrity? (one word)",
        points: 10,
        answerHash: ["d04b98f48e8f8bcc15c6ae5ac050801cd6dcfd428fb5f9e65c4e16e7807340fa"],
        hint: "It is the central cryptographic fingerprint theme of Challenge 1."
      }
    ]
  },
  {
    id: 3,
    phase: 1,
    phaseName: "Phase 1: Foundations",
    title: "Recon the Drive",
    category: "Filesystem Reconnaissance",
    difficulty: "Easy",
    points: 50,
    time: "1-2 hours",
    tools: ["FTK Imager", "Autopsy", "The Sleuth Kit"],
    scenario: "You have acquired a seized drive image. Before hunting for advanced attacker activity or parsing memory dumps, your first duty is baseline reconnaissance: identifying the operating system, file system architecture, user account profiles, timestamp patterns, and key persistence directories. Crucial rule: all operations must mount or inspect evidence in strict read-only mode.",
    evidenceFiles: [
      { name: "NIST CFReDs Hacking Case / Seized Disk Image", desc: "Forensic image mounted read-only for filesystem triage" }
    ],
    commands: [
      "# High-Value Locations to Inspect in FTK Imager:\nWindows\\System32\\config            -> Registry SAM, SYSTEM, SOFTWARE hives\nWindows\\Prefetch                   -> Application execution artifacts (.pf)\nUsers\\<Username>                   -> User profile structures and NTUSER.DAT\n$MFT, $LogFile                     -> NTFS Root Master File Table metadata"
    ],
    images: [
      { id: "IMG-10", file: "IMG-10.png", title: "Filesystem Evidence Tree Recon", desc: "Browsing partition partitions, system directories, and root metadata." }
    ],
    questions: [
      {
        id: "3.1",
        text: "Master File Table - what is the exact name of this NTFS metadata file at disk root?",
        points: 10,
        answerHash: ["74f81ce967f0c27fadd10260f59b41ca5f7b91e62b0c9efa848cfec149286d0c"],
        hint: "Starts with a dollar sign symbol ($...)."
      },
      {
        id: "3.2",
        text: "Which folder under Windows\\System32 holds the registry hives (SAM, SYSTEM...)?",
        points: 10,
        answerHash: ["b79606fb3afea5bd1609ed40b622142f1c98125abcfe89a76a661b0e8e343910"],
        hint: "The directory where Windows stores active hive database files."
      },
      {
        id: "3.3",
        text: "Which folder contains program-execution evidence (.pf files)?",
        points: 10,
        answerHash: ["4653c580b63bba1b5cd175c99bd2f3dbc73ec41694bc304be2e41e1f05bb81cd"],
        hint: "Contains files pre-loaded by the memory manager to accelerate app launch."
      },
      {
        id: "3.4",
        text: "Parent folder of all user profiles on modern Windows?",
        points: 10,
        answerHash: ["7dfb4cf67742cb0660305e56ef816c53fcec892cae7f6ee39b75f34e659d672c"],
        hint: "The directory at C:\\... housing individual account directories."
      },
      {
        id: "3.5",
        text: "Which startup folder is a classic persistence location? (one word)",
        points: 10,
        answerHash: ["8e7e3ff9c84fb08d79d6544ae6803a0a68df5677ca4ea055db6d4f8cca09c768"],
        hint: "The folder that automatically executes binaries upon user login."
      }
    ]
  }
];

const LOCKED_PHASES = [
  {
    phase: 2,
    title: "Phase 2: Disk Forensics",
    duration: "Weeks 2-3",
    labsCount: "8 Challenges",
    desc: "Deep-dive artifact carving and filesystem triage across Windows NTFS, browser history, USB devices, and registry persistence.",
    curriculum: [
      "OS and User Recon in Autopsy",
      "File Carving and Deleted File Recovery (PhotoRec)",
      "MFT Analysis ($MFT Deleted File Records)",
      "Browser History Extraction (Chrome and Firefox SQLite)",
      "USB Device History (Registry USBSTOR and MountedDevices)",
      "Recycle Bin Forensics ($I / $R file parsing)",
      "Prefetch Forensics (Program execution counts & timestamps)",
      "Windows Event Logs First Look (Security & System evtx)"
    ]
  },
  {
    phase: 3,
    title: "Phase 3: Memory Forensics",
    duration: "Weeks 4-5",
    labsCount: "8 Challenges",
    desc: "Investigating volatile RAM images using Volatility 3 to detect hidden injected code, anomalous process trees, and kernel persistence.",
    curriculum: [
      "Process Listing & Anomaly Spotting (pslist / pstree)",
      "Process Memory Dump & String Extraction",
      "Network Connections from Memory (netscan)",
      "malfind - Hunting Injected Shellcode & DLL Stomping",
      "Registry Run Keys Extracted from RAM",
      "Command Line & Console History Triage",
      "Shellcode Extraction & Disassembly",
      "Attacker Process-Tree Reconstruction"
    ]
  },
  {
    phase: 4,
    title: "Phase 4: Network Forensics",
    duration: "Week 6",
    labsCount: "8 Challenges",
    desc: "Packet stream reassembly, covert channel decoding, C2 beacon timing analysis, and DNS tunneling detection with Wireshark and tshark.",
    curriculum: [
      "Top Talkers & Protocol Profiling",
      "Extracting Files from HTTP Transfers",
      "C2 Beacon Detection (Timing & Jitter Analysis)",
      "DNS Tunneling & Base32 Exfiltration",
      "Cleartext Credential Harvesting (FTP, HTTP)",
      "Port Scan & Reconnaissance Detection",
      "SMB File Transfer Reconstruction",
      "Covert Data Hidden in ICMP Payloads"
    ]
  },
  {
    phase: 5,
    title: "Phase 5: Log Analysis",
    duration: "Week 7",
    labsCount: "5 Challenges",
    desc: "Enterprise Windows event log correlation, Sysmon behavioral detection, brute force storm triage, and Plaso super-timeline generation.",
    curriculum: [
      "Brute Force Detection (Event ID 4625 Storm -> 4624 Success)",
      "Lateral Movement (Logon Type 3, RDP 4778/4779)",
      "PowerShell Abuse (Event ID 4104 Script Block, Sysmon 1)",
      "Super Timeline Generation with Plaso (log2timeline)",
      "Persistence Hunting (Scheduled Tasks 4698, Services 7045)"
    ]
  },
  {
    phase: 6,
    title: "Phase 6: Capstone IR Investigation",
    duration: "Week 8",
    labsCount: "1 Master Operation",
    desc: "End-to-end multi-vector incident response investigation of a fully compromised enterprise host combining disk, memory, PCAP, and event logs.",
    curriculum: [
      "Multi-Vector Master Timeline Correlation",
      "MITRE ATT&CK Kill-Chain Mapping (Initial Access to Exfiltration)",
      "Threat Indicator of Compromise (IOC) Enrichment",
      "Executive Incident Response Dossier & Remediation Report"
    ]
  }
];

const STORAGE_KEY = "dfir_learn_progress_v1";

export default function LearnPage() {
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [selectedPhase, setSelectedPhase] = useState("all");
  const [progress, setProgress] = useState({ solved: {} });
  const [inputValues, setInputValues] = useState({});
  const [feedback, setFeedback] = useState({});
  const [visibleHints, setVisibleHints] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedLockedPhase, setSelectedLockedPhase] = useState(null);

  // Load progress from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProgress(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load progress from localStorage", e);
    }
  }, []);

  // Save progress helper
  const saveProgressState = (newSolved) => {
    const updated = { solved: newSolved };
    setProgress(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save progress to localStorage", e);
    }
  };

  // Reset Progress
  const handleResetProgress = () => {
    if (confirm("Reset all solved questions and points? This will clear your progress in localStorage.")) {
      localStorage.removeItem(STORAGE_KEY);
      setProgress({ solved: {} });
      setInputValues({});
      setFeedback({});
    }
  };

  // Submit Answer
  const handleAnswerSubmit = (qId) => {
    const rawVal = (inputValues[qId] || "").trim().toLowerCase();
    if (!rawVal) {
      setFeedback((prev) => ({
        ...prev,
        [qId]: { type: "error", msg: "Please enter an answer before submitting." }
      }));
      return;
    }

    // Locate question
    let targetQ = null;
    for (const ch of CHALLENGES) {
      for (const q of ch.questions) {
        if (q.id === qId) {
          targetQ = q;
          break;
        }
      }
      if (targetQ) break;
    }

    if (!targetQ) return;

    const computed = sha256(rawVal);
    const match = targetQ.answerHash.includes(computed);

    if (match) {
      const newSolved = { ...progress.solved, [qId]: true };
      saveProgressState(newSolved);
      setFeedback((prev) => ({
        ...prev,
        [qId]: { type: "success", msg: `CORRECT! +${targetQ.points} PTS awarded.` }
      }));
    } else {
      setFeedback((prev) => ({
        ...prev,
        [qId]: { type: "error", msg: "INCORRECT. Check spelling, command formatting, or hash string." }
      }));
      setTimeout(() => {
        setFeedback((prev) => {
          const c = { ...prev };
          delete c[qId];
          return c;
        });
      }, 3500);
    }
  };

  // Calculate statistics
  let totalQuestions = 0;
  let solvedQuestions = 0;
  let totalPoints = 0;
  let earnedPoints = 0;

  CHALLENGES.forEach((ch) => {
    ch.questions.forEach((q) => {
      totalQuestions++;
      totalPoints += q.points;
      if (progress.solved && progress.solved[q.id]) {
        solvedQuestions++;
        earnedPoints += q.points;
      }
    });
  });

  const progressPercent = totalQuestions > 0 ? Math.round((solvedQuestions / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen relative z-10 text-zinc-200 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 space-y-8">
        
        {/* Top Control Bar & Stats */}
        <header className="bg-[#0e0e13]/90 border border-zinc-800/80 rounded-2xl p-5 md:p-6 backdrop-blur-xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[11px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded">
                DFIR TRAINING GROUND // CYBERDEFENDERS EDITION
              </span>
              <span className="text-zinc-600">•</span>
              <span className="font-mono text-xs text-zinc-400">Phase 1: Foundations</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white font-[family-name:var(--font-share-tech)] tracking-wide">
              Operational Forensics Lab
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm font-sans mt-0.5 max-w-xl">
              Hands-on, challenge-based digital forensics training. Solve investigative prompts, verify hashes against actual evidence, and earn points as you level up your incident response capabilities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-black/60 border border-zinc-800 px-4 py-3 rounded-xl shrink-0">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Progress</span>
              <div className="w-28 h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 mt-1">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Solved</span>
              <span className="font-mono text-xs sm:text-sm font-bold text-emerald-400">
                {solvedQuestions} / {totalQuestions}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Score</span>
              <span className="font-mono text-xs sm:text-sm font-bold text-cyan-400">
                {earnedPoints} / {totalPoints} PTS
              </span>
            </div>

            <button
              onClick={handleResetProgress}
              className="text-[11px] font-mono text-zinc-500 hover:text-red-400 border border-zinc-800 hover:border-red-500/40 px-2.5 py-1.5 rounded transition-all"
              title="Reset progress stored in localStorage"
            >
              Reset
            </button>
          </div>
        </header>

        {/* ========================================================================= */}
        {/* VIEW 1: HUB / DASHBOARD                                                  */}
        {/* ========================================================================= */}
        {!activeChallenge && (
          <div className="space-y-8 animate-fadeIn">
            {/* Phase Selector Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-zinc-800/80 pb-3 font-mono text-xs">
              <button
                onClick={() => setSelectedPhase("all")}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  selectedPhase === "all"
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold"
                    : "bg-[#0e0e13]/80 border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                All Phases (6)
              </button>
              <button
                onClick={() => setSelectedPhase("phase-1")}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  selectedPhase === "phase-1"
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold"
                    : "bg-[#0e0e13]/80 border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                Phase 1: Foundations
              </button>
              {LOCKED_PHASES.map((lp) => (
                <button
                  key={lp.phase}
                  onClick={() => setSelectedPhase(`phase-${lp.phase}`)}
                  className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                    selectedPhase === `phase-${lp.phase}`
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold"
                      : "bg-[#0e0e13]/80 border-zinc-800 text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <span>Phase {lp.phase}</span>
                  <span className="text-[10px] bg-zinc-900 border border-zinc-800 px-1.5 rounded text-zinc-500">LOCKED</span>
                </button>
              ))}
            </div>

            {/* Active Range: Phase 1 */}
            {(selectedPhase === "all" || selectedPhase === "phase-1") && (
              <section className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-zinc-800/60 pb-2">
                  <h2 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-emerald-400 font-mono">//</span> Phase 1: Foundations (Active Operational Range)
                  </h2>
                  <span className="text-xs font-mono text-zinc-400">Evidence Handling • Hashing • Imaging • Recon</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {CHALLENGES.map((ch) => {
                    const chSolvedCount = ch.questions.filter((q) => progress.solved && progress.solved[q.id]).length;
                    const isAllSolved = chSolvedCount === ch.questions.length;

                    return (
                      <div
                        key={ch.id}
                        onClick={() => setActiveChallenge(ch)}
                        className={`p-6 rounded-2xl bg-[#0e0e13]/90 border transition-all cursor-pointer flex flex-col justify-between group ${
                          isAllSolved
                            ? "border-emerald-500/50 hover:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                            : "border-zinc-800/80 hover:border-emerald-500/40 hover:bg-[#12131a]"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                              {ch.category}
                            </span>
                            <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                              {ch.points} PTS
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors font-sans">
                            {ch.title}
                          </h3>

                          <p className="text-xs text-zinc-400 font-sans line-clamp-3 leading-relaxed">
                            {ch.scenario}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                              {ch.difficulty}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                              {ch.time}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                              {ch.questions.length} Questions
                            </span>
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-zinc-800/80 flex justify-between items-center text-xs font-mono">
                          <span className={isAllSolved ? "text-emerald-400 font-bold" : "text-zinc-500"}>
                            {isAllSolved ? "SOLVED (100%)" : `${chSolvedCount} / ${ch.questions.length} Solved`}
                          </span>
                          <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">
                            {isAllSolved ? "Review Lab →" : "Start Lab →"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Locked Phases 2 through 6 */}
            {(selectedPhase === "all" || selectedPhase.startsWith("phase-")) && (
              <section className="space-y-4 pt-4">
                <div className="flex justify-between items-baseline border-b border-zinc-800/60 pb-2">
                  <h2 className="text-lg font-bold text-zinc-400 font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-zinc-600 font-mono">//</span> Future Roadmap Expansion (Locked Tracks)
                  </h2>
                  <span className="text-xs font-mono text-zinc-500">Unlocks upon completing Phase 1</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {LOCKED_PHASES
                    .filter((lp) => selectedPhase === "all" || selectedPhase === `phase-${lp.phase}`)
                    .map((lp) => (
                      <div
                        key={lp.phase}
                        onClick={() => setSelectedLockedPhase(lp)}
                        className="p-6 rounded-2xl bg-[#0b0c10]/70 border border-zinc-800/60 hover:border-zinc-700 transition-all cursor-pointer flex flex-col justify-between opacity-80 hover:opacity-100 group"
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                              Phase {lp.phase}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                              LOCKED
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-zinc-200 group-hover:text-white transition-colors">
                            {lp.title}
                          </h3>

                          <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                            {lp.desc}
                          </p>

                          <div className="flex gap-2 font-mono text-[10px] text-zinc-500">
                            <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">{lp.duration}</span>
                            <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">{lp.labsCount}</span>
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-zinc-800/60 flex justify-between items-center text-xs font-mono text-zinc-500 group-hover:text-zinc-300">
                          <span>Inspect Syllabus</span>
                          <span>↗</span>
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            )}

          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 2: CHALLENGE WORKSPACE                                               */}
        {/* ========================================================================= */}
        {activeChallenge && (
          <div className="space-y-8 animate-fadeIn">
            {/* Back Button */}
            <button
              onClick={() => setActiveChallenge(null)}
              className="px-4 py-2 bg-zinc-900 text-zinc-300 border border-zinc-700 hover:border-emerald-500/50 hover:text-white rounded-xl transition-all font-mono text-xs flex items-center gap-2"
            >
              <span>←</span>
              <span>Return to Operations Hub</span>
            </button>

            {/* Challenge Header Box */}
            <div className="bg-[#0e0e13]/90 border border-zinc-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-zinc-800/80 pb-4">
                <div>
                  <span className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-wider block">
                    {activeChallenge.phaseName} // {activeChallenge.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-[family-name:var(--font-share-tech)] mt-1">
                    {activeChallenge.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded-lg font-bold">
                    {activeChallenge.points} PTS
                  </span>
                  <span className="px-3 py-1 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-lg">
                    {activeChallenge.difficulty}
                  </span>
                  <span className="px-3 py-1 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-lg">
                    {activeChallenge.time}
                  </span>
                </div>
              </div>

              {/* Scenario */}
              <div className="space-y-2">
                <h3 className="font-mono text-xs text-emerald-400 uppercase tracking-wider font-bold">
                  Incident Scenario &amp; Briefing
                </h3>
                <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                  {activeChallenge.scenario}
                </p>
              </div>

              {/* Evidence & Tooling */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
                  <h4 className="font-mono text-xs text-zinc-300 uppercase font-bold">Evidence Files</h4>
                  <ul className="text-xs text-zinc-400 space-y-1 font-mono">
                    {activeChallenge.evidenceFiles.map((f, idx) => (
                      <li key={idx} className="flex flex-col">
                        <strong className="text-emerald-400">{f.name}</strong>
                        <span className="text-[11px] text-zinc-500">{f.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
                  <h4 className="font-mono text-xs text-zinc-300 uppercase font-bold">Required Tools</h4>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                    {activeChallenge.tools.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Commands Cheat Sheet */}
              {activeChallenge.commands && activeChallenge.commands.length > 0 && (
                <div className="p-4 rounded-xl bg-black/70 border border-zinc-800/80 font-mono text-xs space-y-2">
                  <span className="text-[11px] text-zinc-500 uppercase tracking-wider block font-bold">Commands Cheat Sheet</span>
                  <pre className="text-cyan-300 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {activeChallenge.commands[0]}
                  </pre>
                </div>
              )}
            </div>

            {/* Visual Evidence Gallery */}
            {activeChallenge.images && activeChallenge.images.length > 0 && (
              <section className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-zinc-800/60 pb-2">
                  <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-emerald-400 font-mono">//</span> Visual Intelligence Library (Click to Inspect)
                  </h3>
                  <span className="text-xs font-mono text-zinc-400">{activeChallenge.images.length} Captures</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {activeChallenge.images.map((im) => (
                    <div
                      key={im.id}
                      onClick={() => setSelectedImage(im)}
                      className="group p-2 rounded-xl bg-[#0e0e13]/90 border border-zinc-800 hover:border-emerald-500/50 cursor-pointer transition-all space-y-1.5"
                    >
                      <div className="w-full h-24 rounded-lg overflow-hidden bg-black/80 flex items-center justify-center border border-zinc-800/80">
                        <img 
                          src={`/images/learn/${im.file}`}
                          alt={im.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="font-mono text-[10px] text-zinc-400 group-hover:text-white truncate">
                        {im.id}: {im.title}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Operational Questions & Flag Submission */}
            <section className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-zinc-800/60 pb-2">
                <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                  <span className="text-emerald-400 font-mono">//</span> Operational Questions &amp; Flag Submission
                </h3>
                <span className="text-xs font-mono text-zinc-400">Validated against cryptographic hashes</span>
              </div>

              <div className="space-y-4">
                {activeChallenge.questions.map((q) => {
                  const isSolved = !!(progress.solved && progress.solved[q.id]);
                  const qFeedback = feedback[q.id];
                  const isHintVisible = !!visibleHints[q.id];

                  return (
                    <div
                      key={q.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isSolved
                          ? "bg-black/40 border-emerald-500/40"
                          : "bg-[#0e0e13]/90 border-zinc-800/80"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="font-mono text-xs font-bold text-emerald-400">
                          QUESTION {q.id}
                        </span>
                        <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
                          +{q.points} PTS
                        </span>
                      </div>

                      <p className="text-sm font-sans text-white mb-4">
                        {q.text}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={isSolved ? "[VERIFIED FLAG]" : inputValues[q.id] || ""}
                          disabled={isSolved}
                          onChange={(e) => setInputValues({ ...inputValues, [q.id]: e.target.value })}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !isSolved) {
                              handleAnswerSubmit(q.id);
                            }
                          }}
                          placeholder={isSolved ? "SOLVED" : "Enter answer / flag..."}
                          className="flex-1 min-w-[240px] px-4 py-2.5 rounded-xl bg-black/60 border border-zinc-800 focus:border-emerald-500/60 text-white font-mono text-xs outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                        />

                        <button
                          onClick={() => handleAnswerSubmit(q.id)}
                          disabled={isSolved}
                          className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
                            isSolved
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-not-allowed"
                              : "bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                          }`}
                        >
                          {isSolved ? "COMPLETED" : "SUBMIT"}
                        </button>

                        <button
                          onClick={() => setVisibleHints({ ...visibleHints, [q.id]: !isHintVisible })}
                          className="px-3 py-2.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800 hover:border-amber-500/40 font-mono text-xs transition-all"
                        >
                          HINT
                        </button>
                      </div>

                      {/* Hint Accordion */}
                      {isHintVisible && (
                        <div className="mt-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 font-mono text-xs text-amber-300 animate-fadeIn">
                          <strong>HINT:</strong> {q.hint}
                        </div>
                      )}

                      {/* Feedback Banner */}
                      {qFeedback && (
                        <div
                          className={`mt-3 font-mono text-xs font-bold animate-fadeIn ${
                            qFeedback.type === "success" ? "text-emerald-400" : "text-red-400"
                          }`}
                        >
                          {qFeedback.msg}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

      </main>

      {/* Image Modal Lightbox */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#11141d] border border-zinc-700 rounded-2xl max-w-3xl w-full p-5 space-y-3 shadow-2xl relative"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                  {selectedImage.id} // FORENSIC EVIDENCE CAPTURE
                </span>
                <h4 className="text-base font-bold text-white font-sans mt-0.5">
                  {selectedImage.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-zinc-400 hover:text-white font-mono text-lg px-2 py-1 rounded-lg border border-zinc-800 hover:border-zinc-600"
              >
                ✕
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-zinc-800 max-h-[65vh] flex items-center justify-center bg-black/70">
              <img
                src={`/images/learn/${selectedImage.file}`}
                alt={selectedImage.title}
                className="w-full h-auto object-contain max-h-[62vh]"
              />
            </div>

            <p className="font-mono text-xs text-zinc-400 pt-1">
              {selectedImage.desc}
            </p>
          </div>
        </div>
      )}

      {/* Locked Phase Curriculum Modal */}
      {selectedLockedPhase && (
        <div
          onClick={() => setSelectedLockedPhase(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#11141d] border border-zinc-700 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl relative"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                  PHASE {selectedLockedPhase.phase} // {selectedLockedPhase.duration}
                </span>
                <h4 className="text-lg font-bold text-white font-sans mt-0.5">
                  {selectedLockedPhase.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedLockedPhase(null)}
                className="text-zinc-400 hover:text-white font-mono text-lg px-2 py-1 rounded-lg border border-zinc-800 hover:border-zinc-600"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-zinc-300 font-sans leading-relaxed">
              {selectedLockedPhase.desc}
            </p>

            <div className="space-y-2">
              <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-wider font-bold block">
                Planned Challenges &amp; Syllabus:
              </span>
              <ul className="list-disc list-inside space-y-1 font-mono text-xs text-zinc-300 pl-1">
                {selectedLockedPhase.curriculum.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="text-[11px] font-mono text-zinc-500 pt-2 border-t border-zinc-800">
              Prerequisite: Complete all 3 challenges in Phase 1 (Foundations) to unlock.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
