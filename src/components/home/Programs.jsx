"use client";

import { OpenModalButton } from "@/components/ui/OpenModalButton";
import {
  Award,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  GraduationCap,
  Infinity as InfinityIcon,
  Laptop,
  Layers3,
  Star,
  UsersRound,
} from "lucide-react";

const programs = [
  {
    slug: "starter",
    name: "Marketing",
    accent: "Professional",
    duration: "3 Months",
    description:
      "A focused program to build strong foundations in digital marketing and Meta Ads.",
    modules: "1 – 7",
    extraLabel: "Includes",
    extraValue: "Meta Ads",
    originalFee: "₹50,000",
    discountedFee: "₹40,000",
    highlights: [
      "Foundations to advanced digital marketing",
      "Hands-on learning with real tools & campaigns",
      "Build a strong practical portfolio",
    ],
  },
  {
    slug: "master",
    name: "Marketing",
    accent: "Mastery",
    duration: "5 Months",
    description:
      "A comprehensive program with advanced modules, live campaigns and a 1-month paid internship.",
    modules: "1 – 12",
    extraLabel: "1-Month",
    extraValue: "Paid Internship (₹5,000)",
    originalFee: "₹60,000",
    discountedFee: "₹50,000",
    popular: true,
    highlights: [
      "Complete digital marketing training (Modules 1 – 12)",
      "1-month paid internship for real industry experience",
      "Build, run and optimize live marketing campaigns",
      "Job-ready skills with a professional portfolio",
    ],
  },
];

const assurances = [
  { icon: Laptop, label: <>Live Projects<br />&amp; Hands-on Training</> },
  { icon: BriefcaseBusiness, label: <>Industry-Relevant<br />Skills</> },
  { icon: UsersRound, label: <>100% Placement<br />Support</> },
  { icon: Award, label: <>Certification<br />on Completion</> },
];

function ProgramCard({ program }) {
  const isPopular = program.popular;

  return (
    <article
      className={`relative flex flex-col rounded-[18px] border bg-white p-3.5 shadow-lg shadow-primary/10 sm:p-4 md:p-4 ${
        isPopular ? "border-2 border-primary" : "border-line"
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-md">
          <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-current" />Most Popular Program</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[116px_1fr] sm:items-center sm:gap-4">
        <div
          aria-hidden="true"
          className="flex h-[112px] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-gradient-to-br from-light-alt via-surface-2 to-light sm:h-[116px] sm:w-[116px]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-primary shadow-sm">
            <GraduationCap className="h-6 w-6" />
          </div>
        </div>
        <div className="min-w-0">
          <span className="inline-flex rounded-full bg-light px-3 py-1 text-xs font-bold text-primary">
            {program.duration}
          </span>
          <h3 className="mt-1 font-heading text-2xl font-extrabold leading-[1.05] tracking-tight text-text">
            {program.name}<br /><span className="text-primary">{program.accent}</span>
          </h3>
          <p className="mt-1.5 text-sm leading-tight text-muted">{program.description}</p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface px-1.5 py-2 sm:px-2">
        <div className="flex items-center justify-center gap-1.5 px-0.5">
          <Layers3 className="h-[18px] w-[18px] shrink-0 text-primary" />
          <span className="text-[11px] font-semibold leading-tight text-text sm:text-xs">Modules<br /><span className="text-xs sm:text-sm">{program.modules}</span></span>
        </div>
        <div className="flex items-center justify-center gap-1.5 px-0.5">
          {isPopular ? <BriefcaseBusiness className="h-[18px] w-[18px] shrink-0 text-primary" /> : <InfinityIcon className="h-5 w-5 shrink-0 text-primary" />}
          <span className="text-[11px] font-semibold leading-tight text-text sm:text-xs">{program.extraLabel}<br /><span className="text-xs sm:text-sm">{program.extraValue}</span></span>
        </div>
        <div className="flex items-center justify-center gap-1.5 px-0.5">
          <CalendarDays className="h-[18px] w-[18px] shrink-0 text-primary" />
          <span className="text-[11px] font-semibold leading-tight text-text sm:text-xs">Duration<br /><span className="text-xs sm:text-sm">{program.duration}</span></span>
        </div>
      </div>

      <div className="mt-2 border-t border-line pt-2">
        <h4 className="font-heading text-base font-bold tracking-tight text-primary sm:text-lg">Program Highlights</h4>
        <ul className="mt-1 space-y-1.5">
          {program.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2 text-xs leading-snug text-text sm:text-sm">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-2 rounded-2xl bg-light-alt p-3">
        <h4 className="mb-1 font-heading text-base font-bold tracking-tight text-primary sm:text-lg">Registration Offers</h4>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex min-h-[58px] flex-col items-center justify-center rounded-lg border border-line bg-white px-2 py-1.5 text-center">
            <span className="text-xs font-bold text-text sm:text-sm">Original Fee</span>
            <span className="relative mt-0.5 text-xl font-extrabold leading-tight text-text sm:text-2xl">
              {program.originalFee}
              <span aria-hidden="true" className="absolute left-0 right-0 top-1/2 h-0.5 -rotate-2 bg-primary" />
            </span>
          </div>
          <div className="flex min-h-[58px] flex-col items-center justify-center rounded-lg bg-primary px-2 py-1.5 text-center text-white">
            <span className="text-xs font-bold sm:text-sm">Discounted Fee</span>
            <span className="mt-0.5 text-xl font-extrabold leading-tight sm:text-2xl">{program.discountedFee}</span>
          </div>
        </div>
      </div>

      <OpenModalButton
        source={`program-${program.slug}`}
        course={program.slug}
        className="mx-auto mt-2 flex h-10 w-full max-w-[344px] items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 transition hover:bg-accent"
      >
        Enquire For Admissions <ArrowRight className="h-4 w-4" />
      </OpenModalButton>
    </article>
  );
}

export function Programs() {
  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-surface py-6 md:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-32 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-36 h-[460px] w-[460px] rounded-full bg-light blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <header className="mx-auto mb-5 max-w-5xl text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-light-alt px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
            <GraduationCap className="h-3.5 w-3.5" />
            Job-Ready Digital Marketing Programs
          </div>
          <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-text md:text-4xl lg:text-[40px]">
            Industry-Led <span className="text-primary">Digital Marketing Programs</span>
          </h2>
          <p className="mx-auto mt-2 max-w-4xl text-sm leading-snug text-muted md:text-base">
            Choose the right program for your career. Practical training, live projects and real campaign experience to make you a job-ready digital marketing professional.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          {programs.map((program) => <ProgramCard key={program.slug} program={program} />)}
        </div>

        <div className="mt-4 grid grid-cols-2 divide-x divide-y divide-line lg:grid-cols-4 lg:divide-y-0">
          {assurances.map(({ icon: Icon, label }, index) => (
            <div key={index} className={`flex min-h-12 items-center gap-2 px-2 py-1.5 sm:gap-3 sm:px-3 ${index % 2 === 0 ? "border-l-0" : ""} ${index < 2 ? "border-t-0" : ""} lg:border-t-0`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold leading-snug text-text sm:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
