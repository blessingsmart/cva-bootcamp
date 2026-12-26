"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Handshake,
  HeartHandshake,
  Mail,
  MessageCircle,
  Mic,
} from "lucide-react";
import {
  BOOTCAMP_EMAIL,
  BOOTCAMP_PARTNERS,
  BOOTCAMP_WHATSAPP_DISPLAY,
  BOOTCAMP_WHATSAPP_NUMBER,
  INVOLVED_TRACKS,
  type GetInvolvedTrack,
} from "@/lib/bootcamp";

const TRACK_ICONS: Record<GetInvolvedTrack["id"], typeof Mic> = {
  speakers: Mic,
  volunteers: HeartHandshake,
  sponsors: Handshake,
};

function buildMailto(subject: string, body: string) {
  return `mailto:${BOOTCAMP_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

function buildWhatsApp(text: string) {
  const digits = BOOTCAMP_WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function BootcampGetInvolved() {
  const [activeId, setActiveId] = useState<GetInvolvedTrack["id"]>("speakers");
  const activeTrack =
    INVOLVED_TRACKS.find((t) => t.id === activeId) ?? INVOLVED_TRACKS[0];
  const ActiveIcon = TRACK_ICONS[activeTrack.id];

  return (
    <section
      id="get-involved"
      className="scroll-mt-16 border-b border-white/10 bg-[#07080a] px-6 py-20 text-white md:px-10 md:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
              Build CVA 1.0 With Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Call for Speakers, Volunteers &amp; Sponsors
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              CVA 1.0 is powered by a global ecosystem of engineers, mentors,
              organizers, and forward-thinking partners keeping AI education 100% free.
            </p>
          </div>

          {/* 3-Tab Switcher */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-black/70 p-1.5">
            {INVOLVED_TRACKS.map((track) => {
              const Icon = TRACK_ICONS[track.id];
              const isSelected = track.id === activeId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide capitalize transition-all ${
                    isSelected
                      ? "bg-emerald-400 text-black shadow-sm"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{track.id}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Track Showcase */}
        <div className="mt-10 grid gap-6 overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          {/* Left Description + CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-300">
                <ActiveIcon className="h-3.5 w-3.5" />
                {activeTrack.badge}
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
                {activeTrack.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-emerald-300/90">
                {activeTrack.subtitle}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                {activeTrack.description}
              </p>

              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
                  Why Get Involved
                </h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {activeTrack.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-white/10 pt-6">
              <a
                href={buildMailto(activeTrack.emailSubject, activeTrack.emailBody)}
                className="group inline-flex items-center gap-2.5 rounded-sm bg-emerald-400 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition-all hover:bg-emerald-300"
              >
                <Mail className="h-4 w-4" />
                <span>{activeTrack.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={buildWhatsApp(activeTrack.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.04] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>{activeTrack.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Panel: Who We're Looking For + Direct Contact */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-black/60 p-6 lg:col-span-5">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
                {activeTrack.id === "sponsors"
                  ? "Partnership Formats Welcome"
                  : "Who We're Looking For"}
              </h4>
              <ul className="mt-4 space-y-3">
                {activeTrack.idealFor.map((role, idx) => (
                  <li
                    key={role}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/90"
                  >
                    <span className="font-mono text-xs font-bold text-emerald-400">
                      0{idx + 1}
                    </span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-white/65">
              <div className="font-semibold uppercase tracking-[0.14em] text-white/85">
                Direct Bootcamp Partnerships Desk
              </div>
              <div className="mt-2 space-y-1">
                <div>
                  Email:{" "}
                  <a
                    href={`mailto:${BOOTCAMP_EMAIL}`}
                    className="text-emerald-300 hover:underline"
                  >
                    {BOOTCAMP_EMAIL}
                  </a>
                </div>
                <div>
                  WhatsApp:{" "}
                  <a
                    href={buildWhatsApp("Hello CVA Team! I'd like to get involved in CVA 1.0.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-300 hover:underline"
                  >
                    {BOOTCAMP_WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Existing Sponsors & Partners Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-10 md:flex-row">
          <div className="text-center md:text-left">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Supported By Ecosystem Partners &amp; Sponsors
            </div>
            <p className="mt-1 text-sm text-white/65">
              Thank you to our sponsors helping power CVA 1.0 for learners worldwide.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {BOOTCAMP_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex h-12 items-center rounded-lg border border-white/10 bg-white/[0.92] px-4 py-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-7 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
