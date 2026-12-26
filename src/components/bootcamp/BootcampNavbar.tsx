"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BOOTCAMP_REGISTRATION_URL } from "@/lib/bootcamp";

const NAV_LINKS = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "Timeline", href: "#timeline" },
  { label: "Get Involved", href: "#get-involved" },
  { label: "FAQ", href: "#faq" },
];

export function BootcampNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 text-white backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3 md:px-10 lg:px-12">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label="Computer Vision Africa home"
            className="flex shrink-0 items-center group"
          >
            <Image
              src="/logo-dark.png"
              alt="Computer Vision Africa logo"
              width={200}
              height={64}
              priority
              className="h-10 w-auto object-contain mix-blend-lighten transition-opacity group-hover:opacity-90 md:h-11"
            />
          </Link>
          <span className="hidden h-5 w-px bg-white/15 sm:inline-block" />
          <span className="hidden rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300 sm:inline-flex">
            CVA 1.0 Bootcamp
          </span>
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label="Bootcamp navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/"
            className="text-xs font-medium uppercase tracking-[0.14em] text-white/45 transition-colors hover:text-white/85"
          >
            Community Site
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BOOTCAMP_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-emerald-400 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition-all hover:bg-emerald-300"
          >
            <span>Register Free</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-white/15 p-2 text-white/85 hover:border-white/40 hover:text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-5 lg:hidden">
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-semibold uppercase tracking-[0.15em] text-white/80 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-medium uppercase tracking-[0.15em] text-white/50 hover:text-white"
            >
              ← Back to Community Site
            </Link>
            <a
              href={BOOTCAMP_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-emerald-400 px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-black"
            >
              <span>Register Free</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
