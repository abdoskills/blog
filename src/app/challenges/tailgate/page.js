import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FollowMe from "@/components/FollowMe";
import ObsidianWriteup from "@/components/ObsidianWriteup";

const TAILGATE_QUESTIONS = [
  {
    id: "q1",
    num: "Q1",
    text: "Which eBPF program counts the stolen data as it leaves the gateway? Give its program tag.",
    format: "16 hex",
  },
  {
    id: "q2",
    num: "Q2",
    text: "When was that program loaded into the kernel?",
    format: "UTC, YYYYMMDDTHHMMSSZ, drop any fraction",
  },
  {
    id: "q3",
    num: "Q3",
    text: "What 4-byte marker does that program look for in a packet?",
    format: "8 hex, wire order",
  },
  {
    id: "q4",
    num: "Q4",
    text: "Which address received the stolen data?",
    format: "IPv4",
  },
  {
    id: "q5",
    num: "Q5",
    text: "When did the first packet of stolen data leave the gateway?",
    format: "UTC, YYYYMMDDTHHMMSSZ, drop any fraction",
  },
  {
    id: "q6",
    num: "Q6",
    text: "How many bytes of stolen data did the gateway send to that address?",
    format: "integer, whole Ethernet frames as they left the uplink, 802.1Q tag included, no FCS, only frames that carried the marker",
  },
  {
    id: "q7",
    num: "Q7",
    text: "What bpffs pin keeps the covert hook attached?",
    format: "path",
  },
  {
    id: "q8",
    num: "Q8",
    text: "Which eBPF program hides the C2 socket from the live ss listing? Give its program tag.",
    format: "16 hex",
  },
];

export default function TailgateChallengePage() {
  const mdPath = path.join(process.cwd(), "src", "data", "challenges", "tailgate.md");
  const markdown = fs.readFileSync(mdPath, "utf8");

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />

      <main className="flex-1 pt-20 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">

          {/* Breadcrumbs */}
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
            <Link href="/" className="hover:text-emerald-400 transition-colors">
              HOME
            </Link>
            <span className="text-zinc-600">/</span>
            <Link href="/challenges" className="hover:text-emerald-400 transition-colors">
              MY CHALLENGES
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-emerald-400 uppercase">TAILGATE</span>
          </div>

          {/* Cover Banner */}
          <div className="mb-8 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-black/60 max-w-4xl mx-auto">
            <Image
              src="/images/challenges/tailgate/tailgate_banner.jpg"
              alt="TAILGATE — eBPF Kernel Memory Forensics Banner"
              width={1200}
              height={675}
              priority
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Structured Challenge Header & Briefing HUD */}
          <header className="mb-10 border-b border-zinc-800 pb-8 max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold uppercase">
                My Challenges
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-300 border border-zinc-800 text-xs font-mono">
                DFIR / Blue Team
              </span>
              <span className="px-2.5 py-1 rounded bg-red-950/40 text-red-300 border border-red-800/40 text-xs font-mono font-bold uppercase">
                Expert
              </span>
              <span className="px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                8 Questions
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-[family-name:var(--font-silkscreen)] tracking-wide">
              TAILGATE
            </h1>

            {/* Scenario Briefing Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0a0a0f] border border-zinc-800/90 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Scenario Briefing
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  Download: <code className="text-emerald-300 font-bold">TAILGATE.zip</code>
                </span>
              </div>

              <div className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans space-y-3">
                <p>
                  Customs manifests from Meridian Freight&apos;s Rotterdam branch keep turning up on a broker&apos;s leak channel. The branch reaches the internet through one small Linux VM, <code className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-300 font-mono text-[0.9em]">gw-edge-01</code>, on an 802.1Q-tagged uplink. Its logs are clean, the <code className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-300 font-mono text-[0.9em]">tc</code> filter list shows only the approved traffic accounting, and that accounting shows nothing unusual. The provider stopped the VM with a diagnostic interrupt and captured its memory. Find out what was hiding in the kernel, and how much left.
                </p>
                <p>
                  You get the memory capture, the upstream router&apos;s NetFlow, a 40-minute mirror capture, and four incident documents (the approved change ticket, the provider&apos;s capture note, the responder&apos;s live <code className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-emerald-300 font-mono text-[0.9em]">ss</code> triage, and a threat-intel memo). There is <strong className="text-white">no symbol table in the download</strong>: rebuild one from the image itself (the kernel was built with BTF and kallsyms).
                </p>
              </div>

              {/* Quick Artifact Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2 font-mono text-xs">
                <div className="bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase">Target Host</span>
                  <span className="text-emerald-400 font-bold">gw-edge-01</span>
                </div>
                <div className="bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase">Kernel / Symbols</span>
                  <span className="text-zinc-200 font-bold">6.8.12-edge (BTF)</span>
                </div>
                <div className="bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase">Captures</span>
                  <span className="text-cyan-300 font-bold">RAM · NetFlow · PCAP</span>
                </div>
                <div className="bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase">Package</span>
                  <span className="text-amber-300 font-bold">TAILGATE.zip</span>
                </div>
              </div>

              <p className="text-xs text-zinc-500 font-sans border-t border-zinc-800/80 pt-3">
                Everything in TAILGATE is synthetic and harmless: the &quot;implant&quot; only counts and marks packets it is shown, and the stolen data is random bytes.
              </p>
            </div>

            {/* Structured Investigation Questions */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0a0a0f] border border-zinc-800/90 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                <span className="text-xs font-mono uppercase text-cyan-400 font-bold tracking-wider">
                  Investigation Questions (Click to Jump to Solve)
                </span>
                <span className="text-[10px] font-mono text-zinc-500">8 OBJECTIVES</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {TAILGATE_QUESTIONS.map((q) => (
                  <a
                    key={q.id}
                    href={`#${q.id}`}
                    className="group p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-emerald-500/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="shrink-0 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-[10px] font-bold">
                        {q.num}
                      </span>
                      <p className="text-xs sm:text-[13px] text-zinc-200 group-hover:text-white leading-snug">
                        {q.text}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 pl-9">
                      Format: <span className="text-zinc-400">{q.format}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </header>

          {/* Verbatim Obsidian Writeup */}
          <ObsidianWriteup markdown={markdown} />

          {/* Follow Footer */}
          <div className="mt-16 max-w-4xl mx-auto">
            <FollowMe />
          </div>

        </div>
      </main>
    </div>
  );
}
