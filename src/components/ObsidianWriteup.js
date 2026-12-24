"use client";

import { useState, useEffect, useMemo } from "react";
import CopyButton from "@/components/CopyButton";

function renderInline(text, keyPrefix = "in") {
  // Tokenize ==highlight==, **bold**, *italic*, `code` while preserving exact text
  const parts = [];
  const regex = /(==.+?==|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const k = `${keyPrefix}-${idx++}`;

    if (token.startsWith("==") && token.endsWith("==")) {
      const inner = token.slice(2, -2);
      const cleanCmd = inner.replace(/^🟢\s*/, "").trim();
      parts.push(
        <span
          key={k}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 my-0.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono text-xs sm:text-[13px] break-all align-middle"
        >
          <span>{inner}</span>
          {cleanCmd.length > 0 && <CopyButton text={cleanCmd} />}
        </span>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={k} className="text-white font-bold">
          {renderInline(token.slice(2, -2), `${k}-b`)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={k}
          className="px-1.5 py-0.5 rounded bg-zinc-900/90 border border-zinc-800 text-emerald-300 font-mono text-[0.9em] break-words"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={k} className="text-zinc-200 italic">
          {renderInline(token.slice(1, -1), `${k}-i`)}
        </em>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function slugifyHeading(raw, index) {
  const clean = raw
    .replace(/[*_`]/g, "")
    .trim();
  const qMatch = clean.match(/^(Q\d+)\b/i);
  if (qMatch) return qMatch[1].toLowerCase();
  if (/whole chain on one map/i.test(clean)) return "full-chain";
  if (/so now we did first step/i.test(clean)) return "step-0-done";
  return `sec-${index}`;
}

function parseBlocks(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+\s*$/.test(line.trim())) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Fenced code block
    if (line.trimStart().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push({ type: "code", lang, content: codeLines.join("\n") });
      continue;
    }

    // Standalone image ![alt](src)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      blocks.push({ type: "image", alt: imgMatch[1], src: imgMatch[2] });
      i++;
      continue;
    }

    // Heading (# or ## or ###)
    const hMatch = line.match(/^\s*(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      const id = slugifyHeading(text, blocks.length);
      blocks.push({ type: "heading", level, text, id });
      i++;
      continue;
    }

    // Obsidian callout (> [!type]- title) or blockquote
    if (line.trimStart().startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trimStart().startsWith(">")) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      const first = quoteLines[0] || "";
      const calloutMatch = first.match(/^\[!(\w+)\]([-+]?)\s*(.*)$/);
      if (calloutMatch) {
        const kind = calloutMatch[1].toLowerCase();
        const foldable = calloutMatch[2] === "-" || calloutMatch[2] === "+";
        const defaultOpen = calloutMatch[2] === "+";
        const title = calloutMatch[3] || kind.toUpperCase();
        blocks.push({
          type: "callout",
          kind,
          foldable,
          defaultOpen,
          title,
          body: quoteLines.slice(1).join("\n"),
        });
      } else {
        blocks.push({ type: "quote", body: quoteLines.join("\n") });
      }
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Standalone highlighted command line (*==cmd==* or ==cmd==) -> render as full code box
    const cmdLineMatch = line.trim().match(/^\*?==(.+)==\*?$/);
    if (cmdLineMatch) {
      const cmdText = cmdLineMatch[1].trim();
      const lang = cmdText.startsWith("python")
        ? "python"
        : cmdText.startsWith("vol")
        ? "command"
        : "command";
      blocks.push({ type: "code", lang, content: cmdText });
      i++;
      continue;
    }

    // Regular paragraph / single line block
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trimStart().startsWith("```") &&
      !lines[i].trimStart().startsWith(">") &&
      !/^---+\s*$/.test(lines[i].trim()) &&
      !/^\s*(#{1,3})\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^!\[([^\]]*)\]\(([^)]+)\)$/.test(lines[i].trim()) &&
      !/^\*?==(.+)==\*?$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "para", lines: paraLines });
    }
  }

  return blocks;
}

function RenderBlocks({ blocks, onImageClick, nested = false }) {
  return blocks.map((b, idx) => {
    if (b.type === "hr") {
      return <hr key={idx} className="border-zinc-800/80 my-8" />;
    }

    if (b.type === "code") {
      return (
        <div
          key={idx}
          className="my-4 rounded-xl bg-[#07070c] border border-zinc-800/90 overflow-hidden shadow-lg"
        >
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-zinc-800/80 bg-zinc-950/80 font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
            <span>{b.lang || "text"}</span>
            <CopyButton text={b.content} />
          </div>
          <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] font-mono text-zinc-200 leading-relaxed whitespace-pre">
            <code>{b.content}</code>
          </pre>
        </div>
      );
    }

    if (b.type === "image") {
      return (
        <figure key={idx} className="my-5 space-y-2">
          <button
            type="button"
            onClick={() => onImageClick && onImageClick({ src: b.src, alt: b.alt })}
            className="block w-full rounded-xl overflow-hidden border border-zinc-800/90 bg-black/60 shadow-xl cursor-zoom-in hover:border-emerald-500/40 transition-colors"
          >
            <img
              src={b.src}
              alt={b.alt || "Challenge screenshot"}
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </button>
        </figure>
      );
    }

    if (b.type === "heading") {
      const displayText = b.text.replace(/^\*{1,3}(.+)\*{1,3}$/, "$1");
      if (b.level === 1 && !nested) {
        return (
          <h1
            key={idx}
            id={b.id}
            className="scroll-mt-24 text-2xl sm:text-4xl font-extrabold text-white font-[family-name:var(--font-silkscreen)] tracking-wide pt-4 pb-2"
          >
            {renderInline(displayText, `h1-${idx}`)}
          </h1>
        );
      }
      return (
        <h2
          key={idx}
          id={b.id}
          className="scroll-mt-24 text-xl sm:text-2xl font-bold text-white font-[family-name:var(--font-share-tech)] pt-6 pb-3 mt-6 border-b border-zinc-800/80"
        >
          {renderInline(displayText, `h2-${idx}`)}
        </h2>
      );
    }

    if (b.type === "callout") {
      const accent =
        b.kind === "tip"
          ? "border-emerald-500/35 bg-emerald-950/15"
          : b.kind === "info"
          ? "border-cyan-500/35 bg-cyan-950/15"
          : "border-zinc-700/70 bg-zinc-900/50";
      const labelColor =
        b.kind === "tip"
          ? "text-emerald-400"
          : b.kind === "info"
          ? "text-cyan-400"
          : "text-zinc-300";

      const innerBlocks = parseBlocks(b.body);

      if (b.foldable) {
        return (
          <details
            key={idx}
            open={b.defaultOpen}
            className={`my-3 rounded-xl border ${accent} overflow-hidden group`}
          >
            <summary
              className={`px-4 py-2.5 cursor-pointer select-none font-mono text-xs font-bold flex items-center justify-between ${labelColor} hover:bg-white/5 transition-colors`}
            >
              <span>{b.title}</span>
              <span className="text-[10px] text-zinc-500 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <div className="px-4 pb-4 pt-2 border-t border-zinc-800/60 text-xs sm:text-sm text-zinc-300 space-y-2 leading-relaxed">
              <RenderBlocks blocks={innerBlocks} onImageClick={onImageClick} nested />
            </div>
          </details>
        );
      }

      return (
        <div key={idx} className={`my-3 rounded-xl border ${accent} p-4 text-sm text-zinc-300 space-y-2`}>
          <div className={`font-mono text-xs font-bold ${labelColor}`}>{b.title}</div>
          <RenderBlocks blocks={innerBlocks} onImageClick={onImageClick} nested />
        </div>
      );
    }

    if (b.type === "quote") {
      return (
        <blockquote
          key={idx}
          className="my-3 pl-4 border-l-2 border-emerald-500/50 text-zinc-300 text-sm whitespace-pre-line"
        >
          {renderInline(b.body, `q-${idx}`)}
        </blockquote>
      );
    }

    if (b.type === "ul") {
      return (
        <ul key={idx} className="my-3 space-y-1.5 list-disc list-inside text-sm text-zinc-300 leading-relaxed">
          {b.items.map((item, ii) => (
            <li key={ii}>{renderInline(item, `ul-${idx}-${ii}`)}</li>
          ))}
        </ul>
      );
    }

    if (b.type === "ol") {
      return (
        <ol key={idx} className="my-3 space-y-2 list-decimal list-inside text-sm text-zinc-300 leading-relaxed">
          {b.items.map((item, ii) => (
            <li key={ii}>{renderInline(item, `ol-${idx}-${ii}`)}</li>
          ))}
        </ol>
      );
    }

    // Paragraph (handle single-line flag lines with crisp highlight styling)
    const joined = b.lines.join("\n").trim();
    if (/^\*{0,2}flag\s+Q\d+\s*=/i.test(joined)) {
      return (
        <div
          key={idx}
          className="my-4 p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/40 text-sm sm:text-base font-mono text-emerald-300 shadow-lg"
        >
          {renderInline(joined, `flag-${idx}`)}
        </div>
      );
    }

    return (
      <div key={idx} className="my-3 text-sm sm:text-[15px] text-zinc-300 leading-relaxed space-y-1.5">
        {b.lines.map((ln, li) => (
          <p key={li} className="break-words">
            {renderInline(ln, `p-${idx}-${li}`)}
          </p>
        ))}
      </div>
    );
  });
}

export default function ObsidianWriteup({ markdown }) {
  const blocks = useMemo(() => parseBlocks(markdown), [markdown]);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [activeId, setActiveId] = useState("");

  const navItems = useMemo(() => {
    return blocks
      .filter((b) => b.type === "heading" && (b.id.startsWith("q") || b.id === "full-chain"))
      .map((b) => {
        const clean = b.text.replace(/[*_`]/g, "").trim();
        const label =
          b.id === "full-chain"
            ? "Full Solve Chain"
            : clean.length > 34
            ? `${clean.slice(0, 34)}…`
            : clean;
        return { id: b.id, label };
      });
  }, [blocks]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxImg(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = navItems[0]?.id || "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && y >= el.offsetTop) current = item.id;
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [navItems]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.pageYOffset - 92,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
      {/* Sticky Left Index */}
      <aside className="hidden lg:block lg:col-span-1">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto bg-[#0a0a0f]/95 border border-zinc-800/90 rounded-2xl p-4 space-y-2 font-mono text-xs shadow-xl">
          <div className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold pb-2 border-b border-zinc-800">
            // Navigation
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors text-[11px] cursor-pointer block truncate ${
                activeId === item.id
                  ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </aside>

      {/* Main Verbatim Writeup */}
      <article className="lg:col-span-3 min-w-0 !mt-0 !mb-0 !p-5 sm:!p-8">
        <RenderBlocks blocks={blocks} onImageClick={setLightboxImg} />
      </article>

      {/* Click-to-zoom Lightbox */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <div className="relative max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute -top-10 right-0 text-zinc-300 hover:text-white font-mono text-xs px-3 py-1 rounded bg-zinc-900 border border-zinc-700 cursor-pointer"
            >
              Close [ESC]
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl border border-zinc-800 shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
