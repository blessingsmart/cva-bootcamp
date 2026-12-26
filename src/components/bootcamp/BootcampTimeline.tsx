"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  BOOTCAMP_LINKEDIN_URL,
  BOOTCAMP_REGISTRATION_URL,
  BOOTCAMP_WHATSAPP_URL,
  IMPORTANT_DATES,
} from "@/lib/bootcamp";

const CHECKLIST_STEPS = [
  {
    id: "register",
    title: "Submit your CVA 1.0 registration form",
    detail: "Takes less than 2 minutes. Don't wait until the final hour.",
    actionLabel: "Register Now",
    href: BOOTCAMP_REGISTRATION_URL,
  },
  {
    id: "whatsapp",
    title: "Join the official WhatsApp community",
    detail: "Connect with 4,000+ applicants, ask questions, and get live reminders.",
    actionLabel: "Join WhatsApp",
    href: BOOTCAMP_WHATSAPP_URL,
  },
  {
    id: "linkedin",
    title: "Follow Computer Vision Africa on LinkedIn",
    detail: "Stay updated on selection announcements, speaker reveals, and session schedules.",
    actionLabel: "Follow LinkedIn",
    href: BOOTCAMP_LINKEDIN_URL,
  },
  {
    id: "email",
    title: "Check your email inbox on January 21, 2027",
    detail:
      "Official acceptance emails go out Jan 21. Check your Primary, Spam, and Promotions folders.",
    actionLabel: null,
    href: null,
  },
];

export function BootcampTimeline() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <section
      id="timeline"
      className="scroll-mt-16 border-b border-white/10 bg-black px-6 py-20 text-white md:px-10 md:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
            Important Dates &amp; What&apos;s Next
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
            Key Milestones to Graduation
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            Every date you need to know—from submitting your application to joining
            the global CVA 1.0 kickoff and graduating on April 2, 2027.
          </p>
        </div>

        {/* 4-Step Timeline Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {IMPORTANT_DATES.map((item) => (
            <div
              key={item.title}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                item.highlight
                  ? "border-emerald-400/45 bg-emerald-400/[0.06]"
                  : "border-white/12 bg-white/[0.025] hover:border-white/25"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                    {item.label}
                  </span>
                  <CalendarDays
                    className={`h-4 w-4 ${
                      item.highlight ? "text-emerald-400" : "text-white/40"
                    }`}
                  />
                </div>
                <div
                  className={`mt-4 font-display text-xl font-bold ${
                    item.highlight ? "text-emerald-300" : "text-white"
                  }`}
                >
                  {item.date}
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/68">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive What's Next Checklist */}
        <div className="mt-10 grid gap-6 rounded-2xl border border-white/15 bg-zinc-950/90 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                Applicant Checklist
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                What&apos;s Next After You Register?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/68">
                Our team reviews every registration carefully and notifies selected
                participants on <strong className="text-white">January 21, 2027</strong>.
                Track your progress below so you don&apos;t miss a single step.
              </p>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-white/60">
                <span>Your Progress</span>
                <span className="font-mono font-semibold text-emerald-300">
                  {completedCount}/{CHECKLIST_STEPS.length} done
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                  style={{
                    width: `${(completedCount / CHECKLIST_STEPS.length) * 100}%`,
                  }}
                />
              </div>
              {completedCount === CHECKLIST_STEPS.length && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  You&apos;re all set for CVA 1.0! See you on January 25.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-8">
            {CHECKLIST_STEPS.map((step) => {
              const isDone = !!checked[step.id];
              return (
                <div
                  key={step.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-all sm:flex-row sm:items-center sm:p-5 ${
                    isDone
                      ? "border-emerald-400/40 bg-emerald-400/[0.06]"
                      : "border-white/10 bg-white/[0.025] hover:border-white/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(step.id)}
                    className="flex flex-1 cursor-pointer items-start gap-3.5 text-left"
                  >
                    <span className="mt-0.5 shrink-0">
                      {isDone ? (
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400 text-black">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <Circle className="h-5 w-5 text-white/35" />
                      )}
                    </span>
                    <div>
                      <div
                        className={`text-sm font-semibold sm:text-base ${
                          isDone ? "text-emerald-200 line-through decoration-emerald-400/60" : "text-white"
                        }`}
                      >
                        {step.title}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/60 sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                  </button>

                  {step.actionLabel && step.href && (
                    <a
                      href={step.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
                    >
                      {step.id === "whatsapp" && (
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                      )}
                      <span>{step.actionLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
