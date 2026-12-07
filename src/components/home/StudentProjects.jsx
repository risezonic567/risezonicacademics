"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  ChartNoAxesCombined,
  Megaphone,
  PenLine,
  Search,
  Target,
} from "lucide-react";

const resources = [
  {
    id: "seo",
    titleLines: ["SEO &", "Organic Growth"],
    description: "Learn how to rank higher and get organic traffic.",
    image: "/images/smallpics/seo.png",
    icon: Search,
    href: "/contact",
  },
  {
    id: "google-ads",
    titleLines: ["Google Ads &", "Paid Marketing"],
    description: "Master paid campaigns and maximize ROI.",
    image: "/images/smallpics/GoogleAds.png",
    icon: Target,
    href: "/contact",
  },
  {
    id: "social-media",
    titleLines: ["Social Media", "Marketing"],
    description: "Grow your brand across social platforms.",
    image: "/images/smallpics/socialmedia.png",
    icon: Megaphone,
    href: "/contact",
  },
  {
    id: "content",
    titleLines: ["Content", "Marketing"],
    description: "Create content that educates and converts.",
    image: "/images/smallpics/contentwriter.png",
    icon: PenLine,
    href: "/contact",
  },
  {
    id: "analytics",
    titleLines: ["Analytics &", "Performance"],
    description: "Track performance and make data-driven decisions.",
    image: "/images/smallpics/Analytist.png",
    icon: ChartNoAxesCombined,
    href: "/contact",
  },
  {
    id: "ai-tools",
    titleLines: ["AI Tools &", "Digital Skills"],
    description: "Leverage AI tools to work smarter.",
    image: "/images/smallpics/AI.png",
    icon: BrainCircuit,
    href: "/contact",
  },
];

// Image na mile ya load fail ho to icon dikhega
function ResourceImage({ src, alt, Icon }) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28 lg:h-32 lg:w-32">
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-primary/10"
      />
      {failed ? (
        <Icon className="relative h-10 w-10 text-primary" aria-hidden="true" />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="relative h-full w-full object-contain"
        />
      )}
    </div>
  );
}

function ResourceCard({ item }) {
  const Icon = item.icon;
  const title = item.titleLines.join(" ");

  return (
    <article className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_8px_30px_rgba(15,118,110,0.06)] transition hover:border-primary/50 hover:shadow-[0_12px_40px_rgba(15,118,110,0.12)] sm:gap-5 sm:p-5">
      <ResourceImage src={item.image} alt={title} Icon={Icon} />

      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-lg font-bold leading-tight text-text sm:text-xl">
          {item.titleLines.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </h3>
        <p className="mt-1.5 text-sm leading-snug text-muted">{item.description}</p>

        <Link
          href={item.href}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-primary bg-white px-4 py-1.5 text-sm font-semibold text-accent transition hover:bg-primary hover:text-white"
        >
          Explore Topic <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function StudentProjects() {
  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-white py-10 sm:py-12 lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 h-[360px] w-[520px] -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-8">
        <header className="mx-auto mb-8 max-w-4xl text-center sm:mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-light-alt px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-primary">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Learn by Exploring
          </div>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-text md:text-4xl lg:text-5xl">
            Explore Digital Marketing Resources
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-snug text-muted md:text-base">
            Build practical skills with curated topics, tools and learning guides.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {resources.map((item) => (
            <ResourceCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}