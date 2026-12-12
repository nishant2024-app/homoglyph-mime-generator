"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Info,
  Layers,
  Moon,
  ShieldAlert,
  Sun,
} from "lucide-react";
import { ConverterSection } from "./ConverterSection";
import { ReferenceGrid } from "./ReferenceGrid";

type ActiveTab = "all" | "converter" | "reference";

interface ToastState {
  id: number;
  title: string;
  detail?: string;
}

export function HomoglyphWorkbench() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>("all");
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const showToast = useCallback((title: string, detail?: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), title, detail });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800/80 bg-white/85 dark:bg-[#090d16]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-500/20">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white">
                Unicode Homoglyph &amp; MIME Generator
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                RFC 2047 UTF-8 Base64 Header &amp; A–Z / a–z Lookalike Workbench
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Section Tabs */}
            <nav
              aria-label="Dashboard sections"
              className="hidden md:inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-1"
            >
              {(
                [
                  { id: "all", label: "All Tools" },
                  { id: "converter", label: "Converter" },
                  { id: "reference", label: "A–z Reference" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Dark / Light Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={
                darkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-2 flex gap-1.5">
          {(
            [
              { id: "all", label: "All Tools" },
              { id: "converter", label: "Converter" },
              { id: "reference", label: "A–z Reference" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Educational Disclaimer Banner */}
        <div className="rounded-xl border border-amber-200/80 dark:border-amber-500/20 bg-amber-50/70 dark:bg-amber-500/5 px-4 py-3 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-900 dark:text-amber-200/90 leading-relaxed">
            <strong className="font-semibold">Educational &amp; Testing Use:</strong>{" "}
            Unicode homoglyphs and RFC 2047 MIME encoded-words are provided for
            authorized security testing, email parser validation,
            internationalization (i18n) QA, and typography research. Always use
            responsibly.
          </p>
        </div>

        {(activeTab === "all" || activeTab === "converter") && (
          <ConverterSection onToast={showToast} />
        )}

        {(activeTab === "all" || activeTab === "reference") && (
          <ReferenceGrid onToast={showToast} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-4 px-4 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
        <Info className="w-3.5 h-3.5" />
        <span>
          Visual similarity depends on client OS and sans-serif font fallback
          rendering.
        </span>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-emerald-500/30 bg-slate-900 dark:bg-slate-800 text-white px-4 py-3 shadow-2xl flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <div className="text-xs font-semibold">{toast.title}</div>
            {toast.detail && (
              <div className="text-[11px] font-mono text-slate-300 truncate mt-0.5">
                {toast.detail}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
