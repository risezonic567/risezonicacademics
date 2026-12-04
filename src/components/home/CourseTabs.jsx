"use client";

import { useState } from "react";
import {
  BrainCircuit,
  BookOpen,
  ChartNoAxesCombined,
  CheckCircle2,
  Clapperboard,
  Flag,
  GraduationCap,
  Layers3,
  Mail,
  Megaphone,
  PanelsTopLeft,
  PenLine,
  Play,
  Search,
  ShoppingCart,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";

const moduleTracks = [
  {
    id: "orientation",
    tab: "Program Orientation & Career Roadmap",
    tabLines: ["Program Orientation &", "Career Roadmap"],
    title: "Program Orientation & Career Roadmap",
    description: "Get an overview of the program, career opportunities, and a clear roadmap from learning to job.",
    youtubeId: "bG-AL2Hd6Cc",
    icon: GraduationCap,
    row: 1,
    topics: [
      "Customer Journey, Marketing Funnel & Competitor Analysis",
      "Digital Marketing Foundations, Channels & Customer Fundamentals",
      "Marketing Casestudy Presentation & Viva",
    ],
  },
  {
    id: "digital-foundations",
    tab: "Digital Marketing Foundations",
    tabLines: ["Digital Marketing", "Foundations"],
    title: "Digital Marketing Foundations",
    description: "Core principles of modern digital ecosystems, marketing channels, customer psychology and search visibility.",
    youtubeId: "xsVTqzratPs",
    icon: Layers3,
    row: 1,
    topics: [
      "How digital marketing works & consumer psychology",
      "Website architecture and CMS development with WordPress",
      "Search Engine Optimization (SEO) fundamentals & on-page tactics",
      "High-converting content writing & copywriting frameworks",
      "Organic social media strategy and brand positioning",
    ],
  },
  {
    id: "design-video",
    tab: "Canva & Filmora (Design & Video)",
    tabLines: ["Canva & Filmora", "(Design & Video)"],
    title: "Canva & Filmora (Design & Video)",
    description: "Placeholder overview for the Canva and Filmora design and video track.",
    youtubeId: "OfgU9f1KHAE",
    icon: Clapperboard,
    row: 1,
    topics: ["Design and video production fundamentals", "Creative tools and production workflows", "Practical design and video exercises"],
  },
  {
    id: "social-media",
    tab: "Social Media Marketing (SMO)",
    tabLines: ["Social Media Marketing", "(SMO)"],
    title: "Social Media Marketing (SMO)",
    description: "Build a consistent social presence with practical organic content planning and audience engagement.",
    youtubeId: "eLWY_XmI2UI",
    icon: Megaphone,
    row: 1,
    topics: ["Organic social media strategy and brand positioning", "Social content planning and publishing", "Audience engagement and performance review"],
  },
  {
    id: "wordpress",
    tab: "WordPress Development",
    tabLines: ["WordPress", "Development"],
    title: "WordPress Development",
    description: "Placeholder overview for building and managing websites with WordPress.",
    youtubeId: "GNh5dvy4toI",
    icon: PanelsTopLeft,
    row: 1,
    topics: ["Website structure and WordPress setup", "Pages, themes and content management", "Building a practical website project"],
  },
  {
    id: "seo",
    tab: "SEO",
    tabLines: ["SEO"],
    title: "Search Engine Optimization (SEO)",
    description: "Learn the foundations of search visibility, on-page tactics, technical checks and content optimization.",
    youtubeId: "xsVTqzratPs",
    icon: Search,
    row: 1,
    topics: ["Search Engine Optimization (SEO) fundamentals & on-page tactics", "Technical SEO and website health checks", "Keyword research and content optimization"],
  },
  {
    id: "content-writing",
    tab: "Content Writing & Strategy",
    tabLines: ["Content Writing", "& Strategy"],
    title: "Content Writing & Strategy",
    description: "Placeholder overview for planning and creating clear, useful marketing content.",
    youtubeId: "eLWY_XmI2UI",
    icon: PenLine,
    row: 2,
    topics: ["Content writing and copywriting frameworks", "Content planning for marketing channels", "Writing and reviewing practical campaign content"],
  },
  {
    id: "performance",
    tab: "Performance Marketing",
    tabLines: ["Performance", "Marketing"],
    title: "Performance Marketing",
    description: "Paid acquisition channels, campaign optimization, budget management and conversion attribution.",
    youtubeId: "UoW9WJzy0EE",
    icon: ChartNoAxesCombined,
    row: 2,
    topics: [
      "Google Ads (Search, Display, YouTube, and Performance Max)",
      "Meta Ads Manager (Facebook & Instagram hyper-targeted funnels)",
      "B2B demand generation via LinkedIn Ads",
      "Google Analytics 4 (GA4), GTM, and conversion tracking setup",
      "A/B split testing and landing page conversion rate optimization",
    ],
  },
  {
    id: "ecommerce",
    tab: "E-commerce Marketing",
    tabLines: ["E-commerce", "Marketing"],
    title: "E-commerce Marketing",
    description: "Placeholder overview for marketing products and growing an e-commerce business.",
    youtubeId: "uVWmh3ikMnA",
    icon: ShoppingCart,
    row: 2,
    topics: ["E-commerce marketing fundamentals", "Shopify and multi-channel marketplaces", "Product campaigns and customer retention"],
  },
  {
    id: "email-marketing",
    tab: "Email Marketing & Automation",
    tabLines: ["Email Marketing", "& Automation"],
    title: "Email Marketing & Automation",
    description: "Placeholder overview for building email campaigns, automated journeys and nurture sequences.",
    youtubeId: "uVWmh3ikMnA",
    icon: Mail,
    row: 2,
    topics: ["Email list building and campaign fundamentals", "Automated email nurture sequences", "Campaign performance and optimization"],
  },
  {
    id: "freelancing",
    tab: "Freelancing & Client Acquisition",
    tabLines: ["Freelancing &", "Client Acquisition"],
    title: "Freelancing & Client Acquisition",
    description: "Placeholder overview for building a freelance profile and finding clients for marketing services.",
    youtubeId: "bG-AL2Hd6Cc",
    icon: UsersRound,
    row: 2,
    topics: ["Freelance client acquisition and proposal writing", "Portfolio showcasing and service positioning", "Client communication and project delivery"],
  },
  {
    id: "ai-marketing",
    tab: "AI-Powered Marketing",
    tabLines: ["AI-Powered", "Marketing"],
    title: "AI-Powered Marketing",
    description: "Placeholder overview for using generative AI tools in research, creative work and marketing workflows.",
    youtubeId: "OfgU9f1KHAE",
    icon: BrainCircuit,
    row: 2,
    topics: ["AI tools for ad copy, audience research and scripts", "AI-assisted marketing creative workflows", "Reviewing and refining AI-generated campaign assets"],
  },
  {
    id: "final-project",
    tab: "Final Project (Strategy & Execution)",
    tabLines: ["Final Project", "(Strategy & Execution)"],
    title: "Final Project (Strategy & Execution)",
    description: "Placeholder overview for planning, executing and presenting an end-to-end marketing strategy.",
    youtubeId: "jNQXAC9IVRw",
    icon: Flag,
    row: 2,
    topics: ["Build an end-to-end marketing strategy", "Execute a practical campaign plan", "Present project outcomes and recommendations"],
  },
];

function TrackTab({ track, active, onSelect, divider = true }) {
  const Icon = track.icon;

  return (
    <button
      type="button"
      aria-label={track.tab}
      aria-pressed={active}
      onClick={onSelect}
      className={`relative flex min-h-[46px] min-w-0 items-center justify-center gap-2 px-2 py-1.5 text-left text-xs font-semibold transition-colors duration-200 md:text-[13px] ${
        active
          ? "rounded-xl bg-primary text-white shadow-sm"
          : "text-text hover:rounded-xl hover:bg-white/80"
      } ${divider && !active ? "after:absolute after:bottom-2 after:right-0 after:top-2 after:w-px after:bg-line" : ""}`}
    >
      <Icon className={`h-5 w-5 shrink-0 ${active ? "text-white" : "text-primary"}`} aria-hidden="true" />
      <span className="min-w-0 leading-tight">
        {track.tabLines.map((line) => <span className="block" key={line}>{line}</span>)}
      </span>
    </button>
  );
}

export function CourseTabs() {
  const [activeTrackId, setActiveTrackId] = useState(moduleTracks[0].id);
  const activeTrack = moduleTracks.find((track) => track.id === activeTrackId) || moduleTracks[0];
  const firstRow = moduleTracks.filter((track) => track.row === 1);
  const secondRow = moduleTracks.filter((track) => track.row === 2);

  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-white py-5 md:py-6">
      <div aria-hidden="true" className="pointer-events-none absolute right-1/4 top-1/2 h-[360px] w-[520px] -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-8">
        <header className="mx-auto mb-4 max-w-4xl text-center">
          <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-light-alt px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Comprehensive Curriculum
          </div>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-text md:text-4xl">
            Explore Deep-Dive Module Tracks
          </h2>
          <p className="mx-auto mt-1.5 max-w-3xl text-sm leading-snug text-muted md:text-base">
            Engineered with modern tools, real-time analytics dashboards, and tactical frameworks to ensure true execution mastery.
          </p>
        </header>

        <nav aria-label="Curriculum module tracks" className="mx-auto mb-4 max-w-[1240px] rounded-2xl border border-line bg-light-alt/70 p-2 shadow-sm">
          <div className="hidden lg:grid lg:grid-cols-6 lg:gap-1">
            {firstRow.map((track, index) => (
              <TrackTab
                key={track.id}
                track={track}
                active={track.id === activeTrackId}
                onSelect={() => setActiveTrackId(track.id)}
                divider={index < firstRow.length - 1}
              />
            ))}
          </div>
          <div className="my-1 hidden border-t border-line lg:block" />
          <div className="hidden lg:grid lg:grid-cols-[repeat(6,minmax(0,1fr))_1.35fr] lg:gap-1">
            {secondRow.map((track, index) => (
              <TrackTab
                key={track.id}
                track={track}
                active={track.id === activeTrackId}
                onSelect={() => setActiveTrackId(track.id)}
                divider={index < secondRow.length - 1}
              />
            ))}
          </div>

          <div className="flex snap-x snap-mandatory gap-1 overflow-x-auto overscroll-x-contain pb-1 lg:hidden">
            {moduleTracks.map((track, index) => (
              <div key={track.id} className="w-[176px] shrink-0 snap-start">
                <TrackTab
                  track={track}
                  active={track.id === activeTrackId}
                  onSelect={() => setActiveTrackId(track.id)}
                  divider={index < moduleTracks.length - 1}
                />
              </div>
            ))}
          </div>
        </nav>

        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={activeTrack.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-4 md:p-5"
          >
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-light px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Track Preview
                </div>
                <h3 className="mt-2 line-clamp-2 font-heading text-2xl font-bold leading-tight text-text">
                  {activeTrack.title}
                </h3>
                <p className="mt-1.5 max-w-none text-sm leading-tight text-muted">
                  {activeTrack.description}
                </p>
                <div className="mt-3 max-w-[260px] rounded-xl border border-line bg-white p-1.5 shadow-sm">
                  <YouTubeEmbed
                    key={activeTrack.id}
                    video={{ youtubeId: activeTrack.youtubeId, title: `${activeTrack.title} overview` }}
                  />
                  <div className="flex items-center gap-1.5 px-1.5 pb-0.5 pt-2 text-xs font-semibold text-muted">
                    <Play className="h-3.5 w-3.5 fill-current text-primary" aria-hidden="true" />
                    <span>Watch the Module Overview</span>
                  </div>
                </div>
              </div>

              <div className="min-w-0">
                <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">
                  Practical Topics &amp; Skills Covered
                </h4>
                <div className="max-h-[280px] space-y-2.5 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:var(--color-primary)_transparent]">
                  {activeTrack.topics.map((topic) => (
                    <div
                      key={topic}
                      className="group flex items-start gap-3 rounded-xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-primary/60 sm:px-4"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-light-alt text-primary">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 text-sm font-semibold leading-snug text-text">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
