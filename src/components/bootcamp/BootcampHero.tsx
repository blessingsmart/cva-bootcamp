"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Globe2,
  MessageCircle,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BOOTCAMP_DATES,
  BOOTCAMP_LINKEDIN_URL,
  BOOTCAMP_REGISTRATION_URL,
  BOOTCAMP_WHATSAPP_URL,
} from "@/lib/bootcamp";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeLeft(): CountdownState {
  const target = new Date(BOOTCAMP_DATES.applicationDeadlineISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function BootcampHero() {
  const [timeLeft, setTimeLeft] = useState<CountdownState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : BOOTCAMP_REGISTRATION_URL;
    const text =
      "Join the FREE 3-Month Computer Vision Africa AI Bootcamp (CVA 1.0) — Jan 25 to Apr 2, 2027! 4,000+ registrations from 100+ countries.";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "CVA 1.0 Free AI Bootcamp", text, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const stats = [
    { icon: Users, value: "4,000+", label: "Registrations in 2 Weeks" },
    { icon: Globe2, value: "100+", label: "Countries Represented" },
    { icon: Calendar, value: "3 Months", label: "Jan 25 – Apr 2, 2027" },
    { icon: Sparkles, value: "100% Free", label: "Open Global Access" },
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black text-white">
      {/* Ambient subtle grid & emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.14),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.08),transparent_38%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-14 pb-16 md:px-10 md:pt-20 md:pb-24 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-200">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>4,000+ registrations from 100+ countries in just 2 weeks</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold uppercase leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-[3.85rem]">
              CVA 1.0 — 3-Month{" "}
              <span className="text-emerald-400">Free</span> AI Bootcamp
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Go from <span className="text-white font-medium">AI &amp; deep learning mathematics</span>{" "}
              to <span className="text-white font-medium">Computer Vision, LLMs, AI Agents, APIs</span>,
              and <span className="text-white font-medium">deploying your own AI servers</span> on
              Google Cloud &amp; AWS — live, hands-on, and 100% free.
            </p>

            {/* Key Date Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/80 sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.04] px-3.5 py-2">
                <Calendar className="h-4 w-4 text-emerald-400" />
                <span>
                  <strong className="text-white">Bootcamp:</strong> {BOOTCAMP_DATES.startDateLabel} –{" "}
                  {BOOTCAMP_DATES.endDateLabel}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-sm border border-amber-400/25 bg-amber-400/10 px-3.5 py-2 text-amber-100">
                <Clock className="h-4 w-4 text-amber-300" />
                <span>
                  <strong>Deadline:</strong> {BOOTCAMP_DATES.applicationDeadlineLabel}
                </span>
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={BOOTCAMP_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-emerald-400 px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-black transition-all hover:bg-emerald-300"
              >
                <span>Register for Free</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={BOOTCAMP_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.04] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp Community</span>
              </a>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-white/15 px-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-white/40 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            {/* Secondary quick links */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/55">
              <a
                href={BOOTCAMP_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                Follow CVA on LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="#get-involved"
                className="inline-flex items-center gap-1 transition-colors hover:text-emerald-300"
              >
                Speak, volunteer or sponsor <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Column: Countdown + Bootcamp Visual Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/90 shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/events/cva-1-0-bootcamp.png"
                  alt="Computer Vision Africa CVA 1.0 3-Month Free AI Bootcamp"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur-sm">
                  Applications Open
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                  <span>Application Deadline Countdown</span>
                  <span className="text-amber-300">Jan 20, 2027</span>
                </div>

                {timeLeft && !timeLeft.expired ? (
                  <div className="mt-4 grid grid-cols-4 gap-2.5 text-center">
                    {[
                      { label: "Days", value: pad(timeLeft.days) },
                      { label: "Hours", value: pad(timeLeft.hours) },
                      { label: "Mins", value: pad(timeLeft.minutes) },
                      { label: "Secs", value: pad(timeLeft.seconds) },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-3"
                      >
                        <div className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          {unit.value}
                        </div>
                        <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/50">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-4 text-center text-sm text-white/80">
                    {timeLeft?.expired
                      ? "Applications have closed — acceptance emails go out January 21, 2027."
                      : "Loading live countdown…"}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/65">
                  <span>Acceptance Emails</span>
                  <span className="font-semibold text-white">
                    {BOOTCAMP_DATES.acceptanceEmailsLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/10 pt-10 md:grid-cols-4 md:gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-emerald-400/30 hover:bg-white/[0.04]"
              >
                <Icon className="h-5 w-5 text-emerald-400" />
                <div className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.12em] text-white/55">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
