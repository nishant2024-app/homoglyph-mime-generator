"use client";

import { useMemo, useState } from "react";
import { BookOpen, Filter, Search, X } from "lucide-react";
import {
  ALL_SCRIPTS,
  ALPHABET_KEYS,
  HOMOGLYPHS,
  type HomoglyphScript,
} from "@/data/homoglyphs";
import { toMimeBase64 } from "@/utils/encoding";
import { CopyButton } from "./CopyButton";

type CaseFilter = "all" | "upper" | "lower";
type ScriptFilter = "all" | HomoglyphScript;

interface ReferenceGridProps {
  onToast: (title: string, detail?: string) => void;
}

export function ReferenceGrid({ onToast }: ReferenceGridProps) {
  const [query, setQuery] = useState("");
  const [caseFilter, setCaseFilter] = useState<CaseFilter>("all");
  const [scriptFilter, setScriptFilter] = useState<ScriptFilter>("all");

  const filteredLetters = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    return ALPHABET_KEYS.map((letter) => {
      const isUpper = letter >= "A" && letter <= "Z";
      if (caseFilter === "upper" && !isUpper) return null;
      if (caseFilter === "lower" && isUpper) return null;

      const entries = HOMOGLYPHS[letter] ?? [];
      const matchingEntries = entries.filter((entry) => {
        if (scriptFilter !== "all" && entry.script !== scriptFilter) {
          return false;
        }
        if (!trimmed) return true;
        return (
          letter.toLowerCase() === trimmed ||
          entry.name.toLowerCase().includes(trimmed) ||
          entry.script.toLowerCase().includes(trimmed) ||
          entry.codePoint.toLowerCase().includes(trimmed) ||
          entry.char === query.trim()
        );
      });

      if (matchingEntries.length === 0) return null;

      return {
        letter,
        isUpper,
        entries: matchingEntries,
      };
    }).filter((item): item is NonNullable<typeof item> => item !== null);
  }, [query, caseFilter, scriptFilter]);

  const totalMatches = useMemo(
    () =>
      filteredLetters.reduce((sum, item) => sum + item.entries.length, 0),
    [filteredLetters]
  );

  return (
    <section
      aria-labelledby="reference-heading"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 shadow-sm p-5 sm:p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Section B — Reference Directory</span>
          </div>
          <h2
            id="reference-heading"
            className="text-xl font-bold text-slate-900 dark:text-white mt-1"
          >
            Complete A–Z &amp; a–z Homoglyph Grid
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Browse all {ALPHABET_KEYS.length} English letters with 1-click raw
            character and RFC 2047 MIME Base64 copy actions.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Showing {filteredLetters.length} letters &middot; {totalMatches}{" "}
          lookalikes
        </div>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/40 p-3.5">
        {/* Search */}
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search letter (A, c), script, or U+XXXX..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-8 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Case Filter */}
        <div className="md:col-span-4 flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1">
          {(
            [
              { id: "all", label: "All (A–z)" },
              { id: "upper", label: "Uppercase" },
              { id: "lower", label: "Lowercase" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCaseFilter(item.id)}
              className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                caseFilter === item.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Script Filter */}
        <div className="md:col-span-3 relative flex items-center">
          <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
          <select
            aria-label="Filter by Unicode script"
            value={scriptFilter}
            onChange={(e) => setScriptFilter(e.target.value as ScriptFilter)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 cursor-pointer"
          >
            <option value="all">All Scripts</option>
            {ALL_SCRIPTS.map((script) => (
              <option key={script} value={script}>
                {script}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Character Cards Grid */}
      {filteredLetters.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-12 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No matching homoglyphs found for your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCaseFilter("all");
              setScriptFilter("all");
            }}
            className="mt-3 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredLetters.map(({ letter, isUpper, entries }) => (
            <div
              key={letter}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 overflow-hidden flex flex-col"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600/10 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-mono font-bold text-lg">
                    {letter}
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      {isUpper ? "Uppercase" : "Lowercase"} &ldquo;{letter}&rdquo;
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {entries.length}{" "}
                      {entries.length === 1 ? "lookalike" : "lookalikes"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Lookalike Rows */}
              <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                {entries.map((entry) => {
                  const mimeVal = toMimeBase64(entry.char);
                  return (
                    <div
                      key={`${letter}-${entry.codePoint}`}
                      className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/70 dark:hover:bg-slate-900/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-2xl font-sans text-slate-900 dark:text-white shrink-0 select-all">
                          {entry.char}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="inline-flex items-center rounded-md bg-slate-200/70 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                              {entry.script}
                            </span>
                            <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                              {entry.codePoint}
                            </span>
                          </div>
                          <p
                            className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5"
                            title={entry.name}
                          >
                            {entry.name}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-1.5 shrink-0">
                        <CopyButton
                          value={entry.char}
                          label="Copy Char"
                          toastLabel={`${entry.codePoint} (${entry.char})`}
                          onCopied={(lbl, val) => onToast(`Copied ${lbl}`, val)}
                        />
                        <CopyButton
                          value={mimeVal}
                          label="Copy MIME"
                          toastLabel={`MIME for ${entry.char}`}
                          onCopied={(lbl, val) => onToast(`Copied ${lbl}`, val)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
