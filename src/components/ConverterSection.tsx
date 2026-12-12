"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  Code2,
  Mail,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { HOMOGLYPHS, type HomoglyphEntry } from "@/data/homoglyphs";
import {
  toMimeBase64,
  toUnicodeEscapes,
  toUtf8Base64,
} from "@/utils/encoding";
import { CopyButton } from "./CopyButton";

type ConversionMode = "random" | "custom";

interface ConverterSectionProps {
  onToast: (title: string, detail?: string) => void;
}

const SAMPLE_TEXT = "Security Alert: Verify Account";

function buildDeterministicSelection(text: string): string[] {
  return Array.from(text).map((ch) => {
    const options = HOMOGLYPHS[ch];
    return options && options.length > 0 ? options[0].char : ch;
  });
}

function buildRandomSelection(text: string): string[] {
  return Array.from(text).map((ch) => {
    const options = HOMOGLYPHS[ch];
    if (!options || options.length === 0) return ch;
    const idx = Math.floor(Math.random() * options.length);
    return options[idx].char;
  });
}

export function ConverterSection({ onToast }: ConverterSectionProps) {
  const [inputText, setInputText] = useState(SAMPLE_TEXT);
  const [mode, setMode] = useState<ConversionMode>("random");
  const [selectedChars, setSelectedChars] = useState<string[]>(() =>
    buildDeterministicSelection(SAMPLE_TEXT)
  );
  const [activeTokenIndex, setActiveTokenIndex] = useState<number | null>(null);

  const inputChars = useMemo(() => Array.from(inputText), [inputText]);

  const handleInputChange = (nextText: string) => {
    setInputText(nextText);
    setActiveTokenIndex(null);
    if (mode === "random") {
      setSelectedChars(buildRandomSelection(nextText));
    } else {
      setSelectedChars((prev) =>
        Array.from(nextText).map((ch, idx) => {
          if (idx < prev.length && inputChars[idx] === ch) {
            return prev[idx];
          }
          const options = HOMOGLYPHS[ch];
          return options && options.length > 0 ? options[0].char : ch;
        })
      );
    }
  };

  const handleModeSwitch = (nextMode: ConversionMode) => {
    setMode(nextMode);
    setActiveTokenIndex(null);
    if (nextMode === "random") {
      setSelectedChars(buildRandomSelection(inputText));
    }
  };

  const handleShuffle = () => {
    setSelectedChars(buildRandomSelection(inputText));
    setActiveTokenIndex(null);
  };

  const handleResetAscii = () => {
    setSelectedChars(Array.from(inputText));
    setActiveTokenIndex(null);
  };

  const handlePickChar = (index: number, replacement: string) => {
    setSelectedChars((prev) => {
      const copy = [...prev];
      copy[index] = replacement;
      return copy;
    });
    setActiveTokenIndex(null);
  };

  const rawUnicodeOutput = useMemo(
    () =>
      inputChars
        .map((ch, idx) => selectedChars[idx] ?? ch)
        .join(""),
    [inputChars, selectedChars]
  );

  const mimeOutput = useMemo(
    () => toMimeBase64(rawUnicodeOutput),
    [rawUnicodeOutput]
  );
  const rawBase64Output = useMemo(
    () => toUtf8Base64(rawUnicodeOutput),
    [rawUnicodeOutput]
  );
  const hexEscapeOutput = useMemo(
    () => toUnicodeEscapes(rawUnicodeOutput),
    [rawUnicodeOutput]
  );

  const replacedCount = useMemo(
    () =>
      inputChars.reduce(
        (acc, ch, idx) =>
          (selectedChars[idx] ?? ch) !== ch ? acc + 1 : acc,
        0
      ),
    [inputChars, selectedChars]
  );

  return (
    <section
      aria-labelledby="converter-heading"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 shadow-sm p-5 sm:p-6 space-y-6"
    >
      {/* Header & Mode Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Section A — Interactive Converter</span>
          </div>
          <h2
            id="converter-heading"
            className="text-xl font-bold text-slate-900 dark:text-white mt-1"
          >
            Text &amp; MIME Email Header Generator
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Type any word, name, or email subject to generate exact Unicode
            homoglyphs and RFC 2047 UTF-8 Base64 headers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/90 p-1">
            <button
              type="button"
              onClick={() => handleModeSwitch("random")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                mode === "random"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Randomize Lookalikes</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch("custom")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                mode === "custom"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Per-Letter Customizer</span>
            </button>
          </div>

          {mode === "random" ? (
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleResetAscii}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset ASCII</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Input Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <label htmlFor="homoglyph-input" className="font-medium">
            Source Text / Email Subject
          </label>
          <span>
            {inputChars.length} chars &middot; {replacedCount} substituted
          </span>
        </div>
        <input
          id="homoglyph-input"
          type="text"
          value={inputText}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Type a word, display name, or email subject..."
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 px-4 py-3 text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
        />
      </div>

      {/* Per-Letter Customizer Bar */}
      {mode === "custom" && inputChars.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/40 p-4 space-y-2.5">
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Click any highlighted letter below to choose a specific Unicode
            lookalike:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {inputChars.map((ch, idx) => {
              const options: HomoglyphEntry[] = HOMOGLYPHS[ch] ?? [];
              const current = selectedChars[idx] ?? ch;
              const isModified = current !== ch;
              const hasOptions = options.length > 0;
              const isOpen = activeTokenIndex === idx;

              if (ch === " ") {
                return (
                  <span
                    key={`${idx}-space`}
                    className="w-3 h-9 inline-block"
                    aria-hidden="true"
                  />
                );
              }

              return (
                <div key={`${idx}-${ch}`} className="relative">
                  <button
                    type="button"
                    disabled={!hasOptions}
                    onClick={() =>
                      setActiveTokenIndex(isOpen ? null : idx)
                    }
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-sm font-mono transition-all ${
                      !hasOptions
                        ? "border-slate-200/60 dark:border-slate-800 bg-transparent text-slate-400 dark:text-slate-600 cursor-default"
                        : isOpen
                          ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 ring-2 ring-indigo-500/30 cursor-pointer"
                          : isModified
                            ? "border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 cursor-pointer"
                            : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
                    }`}
                    title={
                      hasOptions
                        ? `Original: ${ch} (${options.length} lookalikes)`
                        : "No lookalikes mapped"
                    }
                  >
                    <span>{current}</span>
                    {hasOptions && (
                      <ChevronDown className="w-3 h-3 opacity-60" />
                    )}
                  </button>

                  {isOpen && hasOptions && (
                    <div className="absolute left-0 top-full mt-1.5 z-30 w-72 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-1.5 space-y-1">
                      <button
                        type="button"
                        onClick={() => handlePickChar(idx, ch)}
                        className={`w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                          current === ch
                            ? "bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200"
                            : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-6 text-center text-base font-mono font-semibold">
                            {ch}
                          </span>
                          <span>Original ASCII</span>
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          ASCII
                        </span>
                      </button>

                      <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                      <div className="max-h-56 overflow-y-auto space-y-0.5">
                        {options.map((opt) => (
                          <button
                            key={opt.codePoint}
                            type="button"
                            onClick={() => handlePickChar(idx, opt.char)}
                            className={`w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                              current === opt.char
                                ? "bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200"
                                : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span className="w-6 text-center text-base font-mono font-semibold shrink-0">
                                {opt.char}
                              </span>
                              <span className="truncate">
                                <span className="font-medium block truncate">
                                  {opt.script}
                                </span>
                                <span className="text-[11px] text-slate-400 block truncate">
                                  {opt.name}
                                </span>
                              </span>
                            </span>
                            <span className="font-mono text-[11px] text-slate-400 shrink-0 ml-2">
                              {opt.codePoint}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Live Output Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Card 1: Raw Unicode Output */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Raw Unicode Output
            </span>
            <CopyButton
              value={rawUnicodeOutput}
              label="Copy Text"
              toastLabel="Raw Unicode Output"
              onCopied={(lbl, val) => onToast(`Copied ${lbl}`, val)}
            />
          </div>
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-3 py-2.5 font-sans text-base text-slate-900 dark:text-slate-100 break-all min-h-[3rem] flex items-center">
            {rawUnicodeOutput || (
              <span className="text-slate-400 text-sm">
                Output will appear here...
              </span>
            )}
          </div>
        </div>

        {/* Card 2: MIME UTF-8 Base64 Output */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Mail className="w-3.5 h-3.5 text-indigo-500" />
              <span>2. MIME UTF-8 Base64</span>
            </span>
            <CopyButton
              value={mimeOutput}
              label="Copy MIME"
              toastLabel="MIME Encoded-Word"
              onCopied={(lbl, val) => onToast(`Copied ${lbl}`, val)}
            />
          </div>
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-3 py-2.5 font-mono text-xs text-indigo-700 dark:text-indigo-300 break-all min-h-[3rem] flex items-center">
            {mimeOutput || (
              <span className="text-slate-400">=?UTF-8?B?...?=</span>
            )}
          </div>
        </div>

        {/* Card 3: Raw Base64 & Hex Escape Output */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Code2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>3. Base64 &amp; Hex Escapes</span>
            </span>
            <div className="flex items-center gap-1.5">
              <CopyButton
                value={rawBase64Output}
                label="Base64"
                toastLabel="Raw UTF-8 Base64"
                onCopied={(lbl, val) => onToast(`Copied ${lbl}`, val)}
              />
              <CopyButton
                value={hexEscapeOutput}
                label="\uXXXX"
                toastLabel="Unicode Hex Escapes"
                onCopied={(lbl, val) => onToast(`Copied ${lbl}`, val)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-3 py-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300 break-all">
              <span className="text-slate-400 select-none mr-1.5">B64:</span>
              {rawBase64Output || "—"}
            </div>
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-3 py-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300 break-all max-h-16 overflow-y-auto">
              <span className="text-slate-400 select-none mr-1.5">HEX:</span>
              {hexEscapeOutput || "—"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
