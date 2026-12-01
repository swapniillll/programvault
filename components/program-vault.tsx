"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { categories, programs, searchPrograms } from "@/lib/programs";
import type { Program } from "@/lib/programs";

type ProgramVaultProps = {
  initialProgramSlug?: string;
};

function Icon({ name, size = 16 }: { name: "search" | "copy" | "check" | "arrow" | "command" | "code" | "external"; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  switch (name) {
    case "search": return <svg {...common}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>;
    case "copy": return <svg {...common}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>;
    case "check": return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
    case "arrow": return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case "command": return <svg {...common}><path d="M9 9V5a2 2 0 1 0-2 2h10a2 2 0 1 0-2-2v14a2 2 0 1 0 2-2H7a2 2 0 1 0 2 2V9" /></svg>;
    case "code": return <svg {...common}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" /></svg>;
    case "external": return <svg {...common}><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" /></svg>;
  }
}

export default function ProgramVault({ initialProgramSlug }: ProgramVaultProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState(initialProgramSlug ?? "");
  const [notice, setNotice] = useState("");
  const [noticeKind, setNoticeKind] = useState<"success" | "info" | "error">("info");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const selectedProgram = useMemo(
    () => programs.find((program) => program.slug === selectedSlug) ?? null,
    [selectedSlug],
  );
  const results = useMemo(() => searchPrograms(query), [query]);
  const groupedPrograms = useMemo(
    () => categories.map((category) => ({ category, items: results.filter((program) => program.category === category) })).filter((group) => group.items.length > 0),
    [results],
  );

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  useEffect(() => {
    setSelectedSlug(initialProgramSlug ?? "");
  }, [initialProgramSlug]);

  useEffect(() => {
    const syncFromLocation = () => {
      const match = window.location.pathname.match(/^\/programs\/([^/]+)\/?$/);
      const slug = match ? decodeURIComponent(match[1]) : "";
      setSelectedSlug(programs.some((program) => program.slug === slug) ? slug : "");
      setCopyState("idle");
      setNotice("");
    };
    window.addEventListener("popstate", syncFromLocation);
    return () => window.removeEventListener("popstate", syncFromLocation);
  }, []);

  const showMessage = useCallback((message: string, kind: "success" | "info" | "error") => {
    setNotice(message);
    setNoticeKind(kind);
  }, []);

  const copyProgram = useCallback(async (program: Program) => {
    if (!program.code?.trim()) {
      setCopyState("idle");
      showMessage("Code hasn’t been added yet. This program is ready for your code.", "info");
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(program.code);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = program.code;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        textarea.remove();
        if (!copied) throw new Error("Clipboard unavailable");
      }
      setCopyState("copied");
      showMessage(`${program.name} copied to clipboard.`, "success");
    } catch {
      setCopyState("error");
      showMessage("Couldn’t copy automatically. Check your browser’s clipboard permission.", "error");
    }
  }, [showMessage]);

  const selectProgram = useCallback((program: Program, copyImmediately = false) => {
    setSelectedSlug(program.slug);
    setCopyState("idle");
    setNotice("");
    if (typeof window !== "undefined" && window.location.pathname !== `/programs/${program.slug}`) {
      window.history.pushState({}, "", `/programs/${program.slug}`);
    }
    if (copyImmediately) void copyProgram(program);
  }, [copyProgram]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const first = results[0];
    if (first) selectProgram(first, true);
    else showMessage("No matching program. Try FCFS, SJF, FIFO, LRU or RR.", "info");
  };

  const openHome = () => {
    setSelectedSlug("");
    setQuery("");
    setNotice("");
    if (window.location.pathname !== "/") window.history.pushState({}, "", "/");
    searchRef.current?.focus();
  };

  return (
    <main className="min-h-screen bg-[#090b0a] text-[#f0f2ee] selection:bg-[#b8f36b] selection:text-[#11150d]">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-5 pb-8 pt-5 sm:px-8 lg:px-12">
        <header className="flex h-12 items-center justify-between">
          <button type="button" onClick={openHome} className="group flex items-center gap-3 rounded-lg text-left" aria-label="ProgramVault home">
            <span className="brand-mark"><Icon name="code" size={19} /></span>
            <span className="text-[15px] font-semibold tracking-[-0.035em]">program<span className="text-[#b8f36b]">vault</span></span>
          </button>

          <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.12em] text-[#808780]">
            <span className="hidden sm:inline">LOCAL LIBRARY</span>
            <span className="h-1 w-1 rounded-full bg-[#b8f36b]" />
            <span className="tabular-nums">{programs.length} PROGRAMS</span>
          </div>
        </header>

        <section className="mx-auto mt-14 w-full max-w-[860px] text-center sm:mt-[4.5rem]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#293329] bg-[#101510]/80 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#a9b1a6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b8f36b] shadow-[0_0_10px_#b8f36b80]" />
            YOUR PRACTICALS, WITHIN REACH
          </div>
          <h1 className="text-[clamp(2.6rem,7vw,5.35rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-[#f2f4ef]">
            Find it. Copy it.<br /><span className="text-[#b8f36b]">Move on.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[430px] text-[14px] leading-6 text-[#858d84] sm:text-[15px]">
            The fastest way to get to your programming practicals. One search, one key, done.
          </p>

          <form onSubmit={handleSubmit} className="search-shell group mx-auto mt-8 flex h-[62px] w-full max-w-[660px] items-center gap-3 rounded-2xl px-4 sm:px-5">
            <span className="shrink-0 text-[#9aa496]"><Icon name="search" size={19} /></span>
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a program… try SJF, FCFS, FIFO, LRU"
              aria-label="Search programs"
              autoComplete="off"
              spellCheck={false}
              className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#edf1e9] outline-none placeholder:text-[#596159] sm:text-[15px]"
            />
            <kbd className="hidden items-center gap-1 rounded-lg border border-[#303930] bg-[#151b15] px-2 py-1 text-[10px] font-medium text-[#9aa396] sm:flex"><span>↵</span><span className="text-[#687168]">ENTER</span></kbd>
          </form>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-[#697269]">
            <span>Try:</span>
            {(["SJF", "FCFS", "FIFO", "LRU", "RR"] as const).map((term) => (
              <button key={term} type="button" onClick={() => { setQuery(term); searchRef.current?.focus(); }} className="font-mono text-[#a9b5a4] transition hover:text-[#b8f36b]">{term}</button>
            ))}
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Press Enter to select & copy</span>
          </div>
        </section>

        <section className="mx-auto mt-12 grid w-full max-w-[1120px] flex-1 grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="panel min-h-[410px] overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-[#222a22] px-5 py-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8e988a]">PROGRAM LIBRARY</p>
                <p className="mt-1 text-[12px] text-[#697469]">{query ? `${results.length} matching ${results.length === 1 ? "program" : "programs"}` : "All practicals, organized"}</p>
              </div>
              <span className="rounded-md border border-[#283128] bg-[#141a14] px-2 py-1 font-mono text-[10px] text-[#9ca997]">{String(results.length).padStart(2, "0")}</span>
            </div>

            <div className="max-h-[560px] overflow-y-auto px-3 py-3">
              {groupedPrograms.length ? groupedPrograms.map((group) => (
                <div key={group.category} className="mb-3 last:mb-0">
                  <div className="flex items-center justify-between px-2 pb-2 pt-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#647063]">{group.category}</span>
                    <span className="font-mono text-[10px] text-[#515b51]">{String(group.items.length).padStart(2, "0")}</span>
                  </div>
                  <div className="space-y-1">
                    {group.items.map((program) => {
                      const active = selectedSlug === program.slug;
                      return (
                        <button
                          key={program.slug}
                          type="button"
                          onClick={() => selectProgram(program)}
                          className={`program-row group/row flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${active ? "program-row-active" : "hover:bg-[#151c15]"}`}
                        >
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[10px] ${active ? "border-[#405438] bg-[#24331e] text-[#c4f28a]" : "border-[#293229] bg-[#151a15] text-[#899486]"}`}>{String(programs.indexOf(program) + 1).padStart(2, "0")}</span>
                          <span className="min-w-0 flex-1">
                            <span className={`block truncate text-[13px] font-medium ${active ? "text-[#eaf4df]" : "text-[#c1c8bd] group-hover/row:text-[#edf2e9]"}`}>{program.name}</span>
                            <span className="mt-0.5 block truncate text-[10px] text-[#677167]">{program.description}</span>
                          </span>
                          <span className={`shrink-0 text-[#687568] transition group-hover/row:translate-x-0.5 group-hover/row:text-[#b8f36b] ${active ? "text-[#b8f36b]" : ""}`}><Icon name="arrow" size={14} /></span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )) : (
                <div className="flex min-h-[260px] flex-col items-center justify-center px-6 text-center">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#293329] bg-[#141914] text-[#788575]"><Icon name="search" size={18} /></span>
                  <p className="text-[13px] font-medium text-[#c7cec2]">No programs found</p>
                  <p className="mt-1 text-[11px] text-[#697369]">Try a shorter name or a common alias.</p>
                </div>
              )}
            </div>
          </div>

          <div className="panel flex min-h-[410px] flex-col overflow-hidden rounded-2xl">
            {selectedProgram ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#222a22] px-5 py-5 sm:px-6">
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#35442f] bg-[#182116] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#b8d69c]">{selectedProgram.category}</span>
                      <span className="rounded-md border border-[#2a322a] bg-[#141914] px-2 py-1 text-[9px] font-semibold tracking-[0.1em] text-[#879184]">{selectedProgram.language}</span>
                    </div>
                    <h2 className="text-[20px] font-semibold tracking-[-0.045em] text-[#edf1e9] sm:text-[22px]">{selectedProgram.name}</h2>
                    <p className="mt-1.5 text-[12px] leading-5 text-[#788276]">{selectedProgram.description}</p>
                    <p className="mt-2 font-mono text-[10px] text-[#556052]">/programs/{selectedProgram.slug}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyProgram(selectedProgram)}
                    disabled={!selectedProgram.code?.trim()}
                    className="copy-button inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-[12px] font-semibold text-[#11170d] transition disabled:cursor-not-allowed disabled:bg-[#34402f] disabled:text-[#84917c] disabled:shadow-none"
                    title={selectedProgram.code?.trim() ? "Copy program code" : "Code has not been added yet"}
                  >
                    {copyState === "copied" ? <Icon name="check" size={15} /> : <Icon name="copy" size={15} />}
                    {copyState === "copied" ? "Copied" : "Copy code"}
                  </button>
                </div>

                <div className="flex flex-1 flex-col px-5 py-5 sm:px-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-[#778274]"><span className="text-[#a4b49a]"><Icon name="code" size={14} /></span> SOURCE CODE</div>
                    <span className="font-mono text-[9px] text-[#566052]">{selectedProgram.code?.trim() ? "READY" : "AWAITING CODE"}</span>
                  </div>
                  {selectedProgram.code?.trim() ? (
                    <pre className="code-window min-h-[220px] flex-1 overflow-auto rounded-xl border border-[#262f26] bg-[#0b0f0b] p-4 text-[12px] leading-6 text-[#c6d0bf]"><code>{selectedProgram.code}</code></pre>
                  ) : (
                    <div className="empty-code flex min-h-[250px] flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#303a2f] bg-[#0c100c] px-6 text-center">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2c3828] bg-[#151d12] text-[#a9d67b]"><Icon name="code" size={21} /></div>
                      <p className="text-[14px] font-semibold tracking-[-0.02em] text-[#e0e7d9]">Code hasn’t been added yet</p>
                      <p className="mt-2 max-w-[280px] text-[11px] leading-5 text-[#768071]">This slot is ready. Add the program in <code className="rounded bg-[#1b2319] px-1.5 py-0.5 text-[#bbd49f]">lib/programs.ts</code> when you’re ready.</p>
                    </div>
                  )}
                  {notice && (
                    <div role="status" className={`mt-3 flex items-center gap-2 rounded-lg border px-3 py-2 text-[11px] ${noticeKind === "success" ? "border-[#344c2b] bg-[#152011] text-[#c1e6a1]" : noticeKind === "error" ? "border-[#51312d] bg-[#211311] text-[#edb5a8]" : "border-[#34402e] bg-[#141b12] text-[#b3c8a5]"}`}>
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />{notice}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-7 py-14 text-center">
                <div className="vault-orbit mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-[25px] border border-[#303b2e] bg-[#141b12] text-[#b8f36b]"><Icon name="code" size={29} /></div>
                <p className="text-[16px] font-semibold tracking-[-0.035em] text-[#e1e8db]">Your code, one search away.</p>
                <p className="mt-2 max-w-[280px] text-[12px] leading-6 text-[#748071]">Search for a practical and press Enter. We’ll select it and copy the code when it’s available.</p>
                <div className="mt-7 flex items-center gap-2 rounded-lg border border-[#293229] bg-[#111611] px-3 py-2 text-[10px] text-[#758072]"><Icon name="command" size={13} /><span>Type a name</span><span className="text-[#4c594a]">→</span><span>Enter</span><span className="text-[#4c594a]">→</span><span className="text-[#b8d69c]">Copied</span></div>
              </div>
            )}
          </div>
        </section>

        <footer className="mx-auto mt-8 flex w-full max-w-[1120px] flex-col items-center justify-between gap-2 border-t border-[#1d251d] pt-5 text-[10px] text-[#5f695d] sm:flex-row">
          <span>PROGRAMVAULT <span className="px-1.5 text-[#374137]">/</span> BUILT FOR THE FLOW</span>
          <span>NO LOGIN · NO DATABASE · JUST YOUR PROGRAMS</span>
        </footer>
      </div>
    </main>
  );
}
