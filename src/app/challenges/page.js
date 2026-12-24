import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FollowMe from "@/components/FollowMe";
import { myChallenges } from "@/data/myChallenges";

export default function MyChallengesHub() {
  return (
    <div className="flex flex-col min-h-screen relative z-10 text-zinc-200 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />

      <main className="flex-grow pt-6 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-12 sm:mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 bg-[#111111]/80 backdrop-blur-md border border-emerald-500/40 px-3 sm:px-4 py-1.5 rounded-full animate-glow-pulse">
            <Link href="/" className="text-zinc-400 hover:text-white transition-colors text-[10px] sm:text-xs font-mono uppercase tracking-wider">
              ← HOME
            </Link>
            <span className="text-zinc-600 font-mono text-xs">/</span>
            <span className="font-mono text-[10px] sm:text-xs text-emerald-400 uppercase tracking-wider sm:tracking-[0.25em]">
              MY CHALLENGES
              <span className="animate-blink inline-block w-1.5 h-3 bg-emerald-400 ml-2 align-middle"></span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-normal sm:tracking-widest font-[family-name:var(--font-silkscreen)] mb-4">
            My Challenges
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
            Original DFIR and blue team challenges I designed and built from scratch — with full solve walkthroughs and real lab screenshots.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <span className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-lg font-mono text-xs font-bold uppercase tracking-wider">
                Authored
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wider">
                Published Challenges ({myChallenges.length})
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">Original Labs</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myChallenges.map((c) => (
              <Link
                key={c.slug}
                href={c.href}
                className="group relative bg-[#0e0e13]/90 rounded-2xl flex flex-col border theme-card transition-all duration-500 hover:-translate-y-1.5 overflow-hidden backdrop-blur-xl min-w-0"
              >
                {c.image && (
                  <div className="relative w-full h-48 overflow-hidden bg-black/60 border-b border-zinc-800/80">
                    <Image
                      src={c.image}
                      alt={c.title}
                      width={600}
                      height={340}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="p-5 flex flex-col flex-grow relative z-20 min-w-0">
                  <div className="flex justify-between items-center gap-2 mb-2 min-w-0">
                    <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-wider font-bold truncate">
                      {c.badge}
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono px-2 py-0.5 rounded font-bold whitespace-nowrap">
                      {c.points}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:theme-text transition-colors duration-300 font-[family-name:var(--font-share-tech)] uppercase tracking-wide break-words">
                    {c.title}
                  </h3>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4 font-sans line-clamp-3 break-words">
                    {c.description}
                  </p>

                  <div className="mt-auto pt-3 border-t border-zinc-800/80 flex flex-wrap gap-1.5 mb-3">
                    {c.tags.map((tag) => (
                      <span key={tag} className="bg-zinc-900/90 text-zinc-400 border border-zinc-800 text-[10px] font-mono px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-[11px] font-mono text-zinc-500 pt-1">
                    <span>{c.time}</span>
                    <span className="theme-cta font-bold flex items-center gap-1 transition-colors text-emerald-400 group-hover:text-emerald-300">
                      Read Writeup <span className="transform transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
          <FollowMe />
        </div>
      </main>
    </div>
  );
}
