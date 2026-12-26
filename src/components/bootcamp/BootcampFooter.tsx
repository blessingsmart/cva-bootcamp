"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, Share2 } from "lucide-react";
import {
  BOOTCAMP_DATES,
  BOOTCAMP_EMAIL,
  BOOTCAMP_LINKEDIN_URL,
  BOOTCAMP_REGISTRATION_URL,
  BOOTCAMP_WHATSAPP_DISPLAY,
  BOOTCAMP_WHATSAPP_NUMBER,
  BOOTCAMP_WHATSAPP_URL,
} from "@/lib/bootcamp";

export function BootcampFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : BOOTCAMP_REGISTRATION_URL;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <>
      {/* Final Conversion CTA Band */}
      <section className="relative overflow-hidden border-b border-white/10 bg-zinc-950 px-6 py-20 text-white md:px-10 md:py-24 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.14),transparent_60%)]"
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
            Don&apos;t Miss Out · CVA 1.0
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-5xl">
            Ready to Build the Future of AI in Africa?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Join <strong className="text-white">4,000+ learners from 100+ countries</strong>{" "}
            for our 3-month free AI Bootcamp running{" "}
            <strong className="text-white">
              {BOOTCAMP_DATES.startDateLabel} – {BOOTCAMP_DATES.endDateLabel}
            </strong>
            . Register today and share this opportunity with a friend who should be part of CVA 1.0!
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={BOOTCAMP_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-sm bg-emerald-400 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-black transition-all hover:bg-emerald-300"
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
              <span>Join WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-white/15 px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  <span>Copy Bootcamp Link</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-7 font-mono text-[11px] tracking-wide text-white/40">
            #ComputerVisionAfrica #CVA10 #AIBootcamp #ArtificialIntelligence #MachineLearning #DeepLearning #ComputerVision #AIAgents
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black px-6 py-12 text-white md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo-dark.png"
              alt="Computer Vision Africa logo"
              width={180}
              height={60}
              className="h-10 w-auto object-contain mix-blend-lighten"
            />
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
            <Link href="/" className="transition-colors hover:text-white">
              Community Site
            </Link>
            <a
              href={BOOTCAMP_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={BOOTCAMP_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${BOOTCAMP_EMAIL}`}
              className="transition-colors hover:text-white"
            >
              {BOOTCAMP_EMAIL}
            </a>
            <a
              href={`tel:${BOOTCAMP_WHATSAPP_NUMBER}`}
              className="transition-colors hover:text-white"
            >
              {BOOTCAMP_WHATSAPP_DISPLAY}
            </a>
          </div>

          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Computer Vision Africa
          </p>
        </div>
      </footer>
    </>
  );
}
