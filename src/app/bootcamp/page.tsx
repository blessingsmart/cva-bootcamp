import type { Metadata } from "next";
import { BootcampNavbar } from "@/components/bootcamp/BootcampNavbar";
import { BootcampHero } from "@/components/bootcamp/BootcampHero";
import { BootcampCurriculum } from "@/components/bootcamp/BootcampCurriculum";
import { BootcampTimeline } from "@/components/bootcamp/BootcampTimeline";
import { BootcampGetInvolved } from "@/components/bootcamp/BootcampGetInvolved";
import { BootcampFAQ } from "@/components/bootcamp/BootcampFAQ";
import { BootcampFooter } from "@/components/bootcamp/BootcampFooter";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import {
  BOOTCAMP_DATES,
  BOOTCAMP_EMAIL,
  BOOTCAMP_FAQS,
  BOOTCAMP_REGISTRATION_URL,
} from "@/lib/bootcamp";

const title = "CVA 1.0 — 3-Month Free AI Bootcamp (Jan 25 – Apr 2, 2027)";
const description =
  "Join 4,000+ applicants from 100+ countries for the Computer Vision Africa 3-Month FREE AI Bootcamp (CVA 1.0). Learn Deep Learning Math, Computer Vision, LLMs, AI Agents, APIs, GCP/AWS deployment & self-hosted AI servers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/bootcamp",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/bootcamp`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: "/events/cva-1-0-bootcamp.png",
        width: 1200,
        height: 630,
        alt: "CVA 1.0 — 3-Month Free AI Bootcamp by Computer Vision Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/events/cva-1-0-bootcamp.png"],
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: "Computer Vision Africa 3-Month FREE AI Bootcamp (CVA 1.0)",
    description,
    startDate: "2027-01-25",
    endDate: "2027-04-02",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    isAccessibleForFree: true,
    organizer: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      email: BOOTCAMP_EMAIL,
    },
    offers: {
      "@type": "Offer",
      url: BOOTCAMP_REGISTRATION_URL,
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validThrough: BOOTCAMP_DATES.applicationDeadlineISO,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BOOTCAMP_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
];

export default function BootcampPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BootcampNavbar />
      <main className="flex-1">
        <BootcampHero />
        <BootcampCurriculum />
        <BootcampTimeline />
        <BootcampGetInvolved />
        <BootcampFAQ />
      </main>
      <BootcampFooter />
    </div>
  );
}
