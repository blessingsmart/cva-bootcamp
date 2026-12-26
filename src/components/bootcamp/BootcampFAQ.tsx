"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { BOOTCAMP_FAQS } from "@/lib/bootcamp";

export function BootcampFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-b border-white/10 bg-black px-6 py-20 text-white md:px-10 md:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Everything You Need to Know
          </h2>
        </div>

        <div className="mt-10 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/80">
          {BOOTCAMP_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-emerald-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-white/70">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
