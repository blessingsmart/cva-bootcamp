"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers, Wrench } from "lucide-react";
import {
  BOOTCAMP_REGISTRATION_URL,
  CURRICULUM_MODULES,
  type CurriculumModule,
} from "@/lib/bootcamp";

type PhaseFilter = "All" | CurriculumModule["phase"];
const PHASES: PhaseFilter[] = ["All", "Foundations", "Core AI", "Production & Infra"];

export function BootcampCurriculum() {
  const [phase, setPhase] = useState<PhaseFilter>("All");
  const [activeNum, setActiveNum] = useState<string>(CURRICULUM_MODULES[0].number);

  const filteredModules =
    phase === "All"
      ? CURRICULUM_MODULES
      : CURRICULUM_MODULES.filter((m) => m.phase === phase);

  const activeModule =
    filteredModules.find((m) => m.number === activeNum) ?? filteredModules[0];

  const handlePhaseChange = (nextPhase: PhaseFilter) => {
    setPhase(nextPhase);
    const nextList =
      nextPhase === "All"
        ? CURRICULUM_MODULES
        : CURRICULUM_MODULES.filter((m) => m.phase === nextPhase);
    if (nextList.length > 0 && !nextList.some((m) => m.number === activeNum)) {
      setActiveNum(nextList[0].number);
    }
  };

  return (
    <section
      id="curriculum"
      className="scroll-mt-16 border-b border-white/10 bg-[#07080a] px-6 py-20 text-white md:px-10 md:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
              Interactive Curriculum · 8 Modules
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              From AI Math to Production Servers
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              Select any module below to inspect what you&apos;ll learn, the hands-on
              outcomes you&apos;ll ship, and the tools you&apos;ll master over 3 intensive months.
            </p>
          </div>

          {/* Phase Filter Pills */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-black/70 p-1.5">
            {PHASES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePhaseChange(p)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  phase === p
                    ? "bg-emerald-400 text-black shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Explorer */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left: Module Selector List */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {filteredModules.map((mod) => {
              const isActive = mod.number === activeModule.number;
              return (
                <button
                  key={mod.number}
                  type="button"
                  onClick={() => setActiveNum(mod.number)}
                  className={`group flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? "border-emerald-400/60 bg-emerald-400/10 text-white"
                      : "border-white/10 bg-white/[0.02] text-white/75 hover:border-white/30 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? "text-emerald-300" : "text-white/40 group-hover:text-white/70"
                      }`}
                    >
                      {mod.number}
                    </span>
                    <div>
                      <div className="text-sm font-semibold leading-snug">
                        {mod.title}
                      </div>
                      <div className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-white/45">
                        {mod.phase} · {mod.duration}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`ml-3 h-2 w-2 shrink-0 rounded-full transition-colors ${
                      isActive ? "bg-emerald-400" : "bg-white/15 group-hover:bg-white/40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Module Detail Card */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-zinc-950 p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                    <Layers className="h-3.5 w-3.5" />
                    Module {activeModule.number} · {activeModule.phase}
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/50">
                    {activeModule.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {activeModule.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                  {activeModule.summary}
                </p>

                <div className="mt-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
                    What You&apos;ll Cover &amp; Build
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {activeModule.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
                    <Wrench className="h-3.5 w-3.5" />
                    <span>Tools &amp; Stack</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeModule.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-sm border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-white/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <p className="text-xs text-white/55">
                  All 8 modules are 100% free &amp; guided by industry mentors.
                </p>
                <a
                  href={BOOTCAMP_REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-emerald-400/50 bg-emerald-400/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300 transition-all hover:bg-emerald-400 hover:text-black"
                >
                  <span>Reserve Your Spot</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
