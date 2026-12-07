"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ctfDossiers } from "@/data/ctfDossiers";

export default function CtfsHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("ALL");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const challenges = ctfDossiers;

  // Distinct Platforms with prioritized ordering
  const platforms = useMemo(() => {
    const priority = [
      "ALL",
      "NahamCon CTF",
      "Spooky CTF",
      "DEADFACE CTF",
      "CyberDefenders",
      "Byte Me CTF 2026",
      "SunshineCTF 2026",
      "CAT CTF 2026",
      "PicoCTF",
    ];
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
        c.tags.some((t) => t.toLowerCase().includes(q)) ||
        (c.includedChallenges && c.includedChallenges.some((ch) => ch.toLowerCase().includes(q)));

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

      <main className="flex-grow pt-6 pb-20">
        {/* Master Hub Header */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10 text-center">
          <div className="mb-3 inline-flex max-w-full items-center justify-center">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.3em] text-center font-bold text-zinc-400">
              NAHAMCON • SPOOKY CTF • DEADFACE CTF • BYTE ME • SUNSHINE • CAT CTF • PICOCTF
              <span className="animate-blink inline-block w-1.5 h-3 ml-2 align-middle bg-current"></span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-normal sm:tracking-widest font-[family-name:var(--font-silkscreen)] mb-4 break-words">
            CTF Competitions
          </h1>
          <p className="text-zinc-400 text-sm md:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            Every CTF competition grouped cleanly into its own dedicated dossier page. Click any competition below to inspect all of its challenges.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-[#0d0d12]/90 border border-zinc-800/90 p-4 rounded-2xl backdrop-blur-xl">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CTF, challenge, or tool..."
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

        {/* Results Count */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between">
          <span className="text-xs font-mono theme-badge px-3 py-1 rounded-full border">
            Showing {filtered.length} of {challenges.length} Dossiers
          </span>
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

        {/* Consolidated CTF Dossier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-12">
          {filtered.map((c) => (
            <Link
              key={c.slug}
              href={c.href}
              className="bg-[#111114] rounded-xl flex flex-col border border-zinc-800/80 transition-all duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015] hover:shadow-[0_20px_45px_rgba(0,0,0,0.7)] hover:border-zinc-500/80 group overflow-hidden theme-card relative"
            >
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 pointer-events-none" />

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

              <div className="p-5 sm:p-6 flex flex-col flex-grow text-center">
                <div className="flex justify-center items-center gap-2 mb-2">
                  <p className="text-zinc-500 group-hover:text-zinc-400 transition-colors text-[11px] font-mono tracking-[0.25em] uppercase font-bold">
                    {c.platform} {c.points ? `• ${c.points}` : ""}
                  </p>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold mb-2 transition-colors duration-300 text-zinc-100 group-hover:text-white text-center font-[family-name:var(--font-share-tech)] tracking-wide">
                  {c.title}
                </h2>

                <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed text-center line-clamp-2 mb-4">
                  {c.tagline || c.description}
                </p>

                <div className="mt-auto pt-3.5 border-t border-zinc-800/80 flex flex-wrap justify-center gap-1.5">
                  {c.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="bg-zinc-900/90 text-zinc-400 border border-zinc-800/90 text-[10px] font-mono px-2.5 py-0.5 rounded tracking-wider uppercase group-hover:border-zinc-700 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
