import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FollowMe from "@/components/FollowMe";
import ObsidianWriteup from "@/components/ObsidianWriteup";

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
