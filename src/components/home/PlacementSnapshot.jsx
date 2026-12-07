"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, TrendingUp, IndianRupee , Award, Building2, CheckCircle2 } from "lucide-react";

const companies = [
  { name: "IBM", logo: "/images/comimag/960px-IBM_Logo_1967-1972.svg.png" },
  { name: "Cognizant", logo: "/images/comimag/960px-Cognizant_logo_2022.svg.png" },
  { name: "HCL", logo: "/images/comimag/960px-HCLTech.svg.png" },
  { name: "Accenture", logo: "/images/comimag/960px-Accenture_logo.svg.png" },
  { name: "Capgemini", logo: "/images/comimag/960px-Capgemini_201x_logo.svg.png" },
  { name: "Infosys", logo: "/images/comimag/960px-Infosys_Technologies_logo.svg.png" },
  { name: "Wipro", logo: "/images/comimag/960px-Wipro_Primary_Logo_Color_RGB.svg.png" },
  // { name: "Zomato", logo: "/images/comimag/960px-Zomato_Logo.png" },
  { name: "Tech Mahindra", logo: "/images/comimag/960px-TM_Logo_Color_Pos_RGB.svg.png" },

];

function CompanyLogoCard({ company }) {
  const [hasLogo, setHasLogo] = useState(false);

  useEffect(() => {
    let isMounted = true;

    fetch(company.logo, { method: "HEAD", cache: "no-store" })
      .then((response) => {
        if (isMounted) setHasLogo(response.ok);
      })
      .catch(() => {
        if (isMounted) setHasLogo(false);
      });

    return () => {
      isMounted = false;
    };
  }, [company.logo]);

  return (
    <div className="group flex h-20 items-center justify-center rounded-xl border border-line/80 bg-white px-6 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md md:h-24 md:rounded-2xl">
      {hasLogo ? (
        <Image
          src={company.logo}
          alt={`${company.name} logo`}
          width={220}
          height={80}
          sizes="(max-width: 767px) 40vw, 22vw"
          unoptimized
          onError={() => setHasLogo(false)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="font-heading text-lg font-bold text-text md:text-xl">{company.name}</span>
      )}
    </div>
  );
}

export function PlacementSnapshot() {
  const pillars = [
    {
      title: "1-on-1 Portfolio & Resume Audits",
      desc: "Practicing recruiters personally refine your case studies to pass automated ATS filters.",
    },
    {
      title: "Technical Mock Interview Rounds",
      desc: "Simulate live campaign troubleshooting and budget allocation rounds with agency directors.",
    },
    {
      title: "Direct Placement Drives",
      desc: "Fast-track introductions to active marketing vacancies at 150+ verified agency & brand partners.",
    },
  ];

  return (
    <section className="relative border-b border-line/60 bg-white py-20 sm:py-28 overflow-hidden">
      {/* Background ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[350px] w-[800px] bg-gradient-to-b from-[#D1FAE5]/40 via-[#2DD4BF]/10 to-transparent blur-3xl opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/30 bg-[#D1FAE5]/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-3">
            <Building2 className="h-3.5 w-3.5 text-[#14B8A6]" />
            <span>Dedicated Corporate Relations Cell</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-text">
            Placement Track Record & Salary Benchmarks
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed max-w-2xl mx-auto">
            Our corporate relations desk bridges the gap between academy training and full-time employment at top-tier digital agencies and brands.
          </p>
        </div>

        {/* 3 Metric Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 sm:mb-16">
          {/* Card 1: Peak Package */}
          <div className="group relative rounded-2xl border border-line/80 bg-white p-7 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#14B8A6]/50 hover:shadow-[0_16px_36px_rgba(20,184,166,0.12)] hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D1FAE5] text-[#0F766E] transition-transform group-hover:scale-105">
                <TrendingUp className="h-6 w-6 text-[#14B8A6]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] bg-[#D1FAE5]/60 px-2.5 py-1 rounded-md">
                Peak Package
              </span>
            </div>
            <div className="font-heading text-3xl sm:text-4xl font-extrabold text-text group-hover:text-[#0F766E] transition-colors">
              {siteConfig.stats.highestPackage}
            </div>
            <p className="mt-2 text-sm text-muted">
              Highest compensation secured by recent campus drive graduates.
            </p>
          </div>

          {/* Card 2: Average CTC */}
          <div className="group relative rounded-2xl border-2 border-[#14B8A6] bg-[#F8FAF9] p-7 sm:p-8 shadow-[0_8px_30px_rgba(20,184,166,0.1)] transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14B8A6] text-white transition-transform group-hover:scale-105">
                <IndianRupee  className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-white bg-[#0F766E] px-2.5 py-1 rounded-md">
                Cohort Median
              </span>
            </div>
            <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F766E]">
              {siteConfig.stats.averagePackage}
            </div>
            <p className="mt-2 text-sm text-muted">
              Average starting salary across performance and growth tracks.
            </p>
          </div>

          {/* Card 3: Placement Ratio */}
          <div className="group relative rounded-2xl border border-line/80 bg-white p-7 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#14B8A6]/50 hover:shadow-[0_16px_36px_rgba(20,184,166,0.12)] hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D1FAE5] text-[#0F766E] transition-transform group-hover:scale-105">
                <Award className="h-6 w-6 text-[#14B8A6]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] bg-[#D1FAE5]/60 px-2.5 py-1 rounded-md">
                Hiring Success
              </span>
            </div>
            <div className="font-heading text-3xl sm:text-4xl font-extrabold text-text group-hover:text-[#0F766E] transition-colors">
              {siteConfig.stats.placementRate}
            </div>
            <p className="mt-2 text-sm text-muted">
              Of active job-seeking alumni placed within 90 days of graduation.
            </p>
          </div>
        </div>

        {/* Graduate company logos */}
        <div className="mb-6 rounded-3xl border border-line bg-surface-2 p-5 shadow-sm md:p-6">
          <div className="mb-5 flex items-center justify-center gap-4 text-center">
            <span aria-hidden="true" className="hidden h-px flex-1 bg-primary md:block" />
            <h3 className="font-heading text-base font-extrabold uppercase leading-tight tracking-wide text-text md:text-xl">
              <span className="block md:inline">Where Our Graduates Build</span>
              <span className="block text-primary md:mx-2 md:inline">Careers &amp; Lead Growth</span>
            </h3>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-primary md:block" />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {companies.map((company) => (
              <CompanyLogoCard key={company.name} company={company} />
            ))}
          </div>
        </div>

        {/* 3 Pillars Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-line/70"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D1FAE5] text-[#0F766E] mt-0.5">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-sm sm:text-base text-text mb-1">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to /placement */}
        <Reveal className="text-center">
          <Link
            href="/placement"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white font-bold transition-all text-sm sm:text-base shadow-sm hover:shadow-[0_4px_16px_rgba(20,184,166,0.3)] group cursor-pointer"
          >
            <span>Explore Complete Placement Report & Company Roster</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
