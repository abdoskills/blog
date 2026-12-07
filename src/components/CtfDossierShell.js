"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CopyButton from "@/components/CopyButton";
import FollowMe from "@/components/FollowMe";

/** Renders an evidence screenshot card with caption and lazy loading. */
export function ScreenshotCard({ src, caption, alt = "Forensic Evidence Screenshot" }) {
  return (
    <div className="rounded-2xl border border-zinc-800 overflow-hidden bg-black/60 shadow-xl my-5 group transition-all hover:border-cyan-500/40">
      <div className="px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-zinc-200 font-bold">{caption}</span>
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800/80 text-cyan-400 border border-zinc-700/60 uppercase tracking-wider font-mono">
          Evidence Screenshot
        </span>
      </div>
      <div className="p-3 sm:p-4 flex justify-center bg-black/50">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="rounded-xl max-h-[580px] w-auto max-w-full object-contain border border-zinc-800/60 shadow-2xl transition-transform duration-300 group-hover:scale-[1.01]"
        />
      </div>
    </div>
  );
}

/** Renders a copyable monospace code or terminal block. */
export function CodeBox({ title, code, tone = "cyan" }) {
  const colorMap = {
    cyan: "text-cyan-300",
    emerald: "text-emerald-300",
    amber: "text-amber-300",
    purple: "text-purple-300",
  };
  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#0d0d12] overflow-hidden my-4 shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/80 border-b border-zinc-800 font-mono text-xs text-zinc-400">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400/80" />
          <span className="text-zinc-300">{title}</span>
        </span>
        <CopyButton text={code} />
      </div>
      <pre className={`p-4 font-mono text-xs sm:text-sm ${colorMap[tone] || colorMap.cyan} overflow-x-auto whitespace-pre leading-relaxed`}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** Copies a direct deep-link anchor URL for a specific challenge section. */
export function ShareChallengeButton({ basePath, challengeId, challengeTitle }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}${basePath}#${challengeId}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      title={`Copy direct link to ${challengeTitle}`}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-400 hover:text-cyan-300 border border-zinc-800 hover:border-cyan-500/30 transition-all text-xs font-mono cursor-pointer"
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
      <span>{copied ? "Link Copied!" : "Share Link"}</span>
    </button>
  );
}

/** Displays the verified captured flag with a copy button. */
export function FlagCard({ flag, note }) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-zinc-900/90 to-zinc-900/90 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-4 shadow-xl">
      <div className="space-y-1 min-w-0">
        <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Verified Captured Flag
        </span>
        <code className="text-base sm:text-xl font-mono font-bold text-white break-all selection:bg-emerald-500/30">
          {flag}
        </code>
        {note && <p className="text-xs text-zinc-400 font-sans">{note}</p>}
      </div>
      <CopyButton text={flag} />
    </div>
  );
}

/** Reusable multi-challenge CTF dossier page shell with ScrollSpy sidebar and mobile switcher. */
export default function CtfDossierShell({
  breadcrumbName,
  pillText,
  title,
  subtitle,
  stats,
  bannerSrc,
  bannerAlt,
  challenges,
  children,
}) {
  const [activeChallengeId, setActiveChallengeId] = useState(challenges[0]?.id || "");
  const [activeSectionId, setActiveSectionId] = useState(challenges[0]?.sections?.[0]?.id || "");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const ch of challenges) {
        const el = document.getElementById(ch.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveChallengeId(ch.id);
            for (const sec of ch.sections) {
              const secEl = document.getElementById(sec.id);
              if (secEl && scrollPosition >= secEl.offsetTop - 50) {
                setActiveSectionId(sec.id);
              }
            }
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [challenges]);

  const scrollToElement = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen relative z-10 text-zinc-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />

      {/* Mobile Sticky Challenge Switcher */}
      <div className="lg:hidden sticky top-16 z-30 bg-[#09090c]/90 backdrop-blur-md border-y border-zinc-800/80 py-2.5 px-4 overflow-x-auto flex gap-2 no-scrollbar">
        {challenges.map((c) => (
          <button
            key={c.id}
            onClick={() => scrollToElement(c.id)}
            className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-mono transition-all duration-200 flex items-center gap-1.5 ${
              activeChallengeId === c.id
                ? "bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                : "bg-zinc-900/90 text-zinc-400 border border-zinc-800 hover:text-white"
            }`}
          >
            <span>{c.num}.</span>
            <span>{c.title}</span>
          </button>
        ))}
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-24">
        {/* Breadcrumbs */}
        <nav className="mb-6 flex items-center gap-2 font-mono text-xs text-zinc-400">
          <Link href="/" className="hover:text-cyan-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/ctfs" className="hover:text-cyan-400 transition-colors">
            CTFs
          </Link>
          <span>/</span>
          <span className="text-cyan-400 font-bold">{breadcrumbName}</span>
        </nav>

        {/* Hero Section */}
        <header className="mb-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-cyan-500/40 text-xs font-mono font-bold tracking-wider text-cyan-400 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>{pillText}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white font-[family-name:var(--font-share-tech)] tracking-tight leading-tight">
            {title}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-3xl font-sans leading-relaxed">
            {subtitle}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs pt-2">
            {stats.map((s) => (
              <div key={s.label} className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
                <span className="text-zinc-500 block uppercase">{s.label}</span>
                <span className={`font-bold text-sm sm:text-base ${s.colorClass || "text-white"}`}>
                  {s.value}
                </span>
              </div>
            ))}
          </div>

          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl bg-black/60">
            <Image src={bannerSrc} alt={bannerAlt} fill priority className="object-cover" />
          </div>
        </header>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="hidden lg:block lg:col-span-4 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 space-y-4 font-mono text-xs custom-scrollbar">
            <div className="p-4 rounded-2xl bg-[#0b0b10]/90 border border-zinc-800/80 backdrop-blur-md space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                <span className="text-zinc-400 font-bold uppercase tracking-wider text-[11px]">
                  Operations Index
                </span>
                <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px]">
                  {challenges.length} Ops
                </span>
              </div>

              <div className="space-y-1">
                {challenges.map((ch) => {
                  const isActive = activeChallengeId === ch.id;
                  return (
                    <div key={ch.id} className="space-y-1">
                      <a
                        href={`#${ch.id}`}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all ${
                          isActive
                            ? "bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold"
                            : "text-zinc-400 hover:text-white hover:bg-zinc-900/60"
                        }`}
                      >
                        <span className="truncate">
                          {ch.num}. {ch.title}
                        </span>
                        <span className="text-[10px] text-zinc-500 shrink-0 ml-2">
                          {ch.points}
                        </span>
                      </a>

                      {isActive && (
                        <div className="pl-4 space-y-0.5 border-l border-cyan-500/30 ml-3 py-1">
                          {ch.sections.map((sec) => (
                            <a
                              key={sec.id}
                              href={`#${sec.id}`}
                              className={`block px-2 py-1 rounded text-[11px] truncate transition-colors ${
                                activeSectionId === sec.id
                                  ? "text-cyan-400 font-bold bg-cyan-500/10"
                                  : "text-zinc-500 hover:text-zinc-300"
                              }`}
                            >
                              {sec.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-16 min-w-0">
            {children}

            <FollowMe
              backHref="/"
              backLabel="Back to Home"
              hubHref="/ctfs"
              hubLabel="CTF Competitions"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
