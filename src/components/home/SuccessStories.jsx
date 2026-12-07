"use client";

import { useState } from "react";
import Link from "next/link";
import { testimonials } from "@/data/testimonials";
import { Star, Play, Sparkles, ArrowRight } from "lucide-react";

function getYouTubeId(url) {
  if (!url) return null;
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname === "youtu.be") return parsedUrl.pathname.slice(1) || null;
    if (parsedUrl.pathname === "/watch") return parsedUrl.searchParams.get("v");
    return parsedUrl.pathname.match(/\/shorts\/([\w-]{11})/)?.[1] ?? null;
  } catch {
    return null;
  }
}

function getInitials(name = "") {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Avatar({ testimonial, className = "" }) {
  if (testimonial.image) {
    return (
      <img
        src={testimonial.image}
        alt={testimonial.name}
        loading="lazy"
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <span
      className={`flex items-center justify-center bg-light-alt font-heading font-bold text-accent ${className}`}
    >
      {getInitials(testimonial.name)}
    </span>
  );
}

function Rating({ value }) {
  const rating = Number(value) || 5;
  return (
    <span className="inline-flex items-center gap-1">
      {[...Array(Math.round(rating))].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
      ))}
      <span className="ml-1 text-sm font-semibold text-text">{rating.toFixed(1)}</span>
    </span>
  );
}

function FeaturedVideo({ testimonial, isPlaying, onPlay }) {
  const videoId = getYouTubeId(testimonial.videoUrl);

  return (
    <div className="rounded-2xl border border-line bg-white p-2 shadow-[0_12px_40px_rgba(15,118,110,0.08)] sm:p-2.5">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-2">
        {isPlaying && videoId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            title={testimonial.videoLabel || testimonial.name}
          />
        ) : videoId ? (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play video of ${testimonial.name}`}
            className="group absolute inset-0 block h-full w-full text-left"
          >
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt={testimonial.videoLabel || testimonial.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {testimonial.duration && (
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                <Play className="h-3 w-3 fill-current" /> {testimonial.duration}
              </span>
            )}

            <span className="absolute left-1/2 top-1/2 flex h-9  w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-accent shadow-xl transition-transform group-hover:scale-105 sm:h-16 sm:w-16">
              <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" />
            </span>

            <span className="absolute inset-x-4 bottom-4 flex gap-2 sm:inset-x-6 sm:bottom-6">
              <span className="font-heading text-4xl font-bold leading-none text-primary">“</span>
              <span className="line-clamp-3 text-sm font-semibold leading-snug text-white sm:text-lg">
                {testimonial.quote}
              </span>
            </span>
          </button>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center border border-dashed border-primary/40 bg-light-alt p-4 text-center">
            <div>
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-accent shadow-sm">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              <p className="mt-3 text-sm font-bold text-accent">{testimonial.videoLabel}</p>
              <p className="mt-1 text-xs text-muted">Student video coming soon</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 rounded-xl px-2 py-2.5 sm:px-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar testimonial={testimonial} className="h-11 w-11 shrink-0 rounded-full text-sm" />
          <div className="min-w-0">
            <h3 className="truncate font-heading text-base font-bold text-text">{testimonial.name}</h3>
            <p className="truncate text-sm text-muted">{testimonial.role}</p>
          </div>
        </div>
        <div className="hidden border-l border-line pl-4 sm:block">
          <Rating value={testimonial.rating} />
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ testimonial, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Show story of ${testimonial.name}`}
      className="group flex w-full flex-1 items-center gap-4 rounded-2xl border border-line bg-white p-3 text-left shadow-[0_8px_30px_rgba(15,118,110,0.06)] transition hover:border-primary/60 hover:shadow-[0_12px_40px_rgba(15,118,110,0.12)] sm:gap-5 sm:p-4"
    >
      <Avatar
        testimonial={testimonial}
        className="h-28 w-24 shrink-0 rounded-xl text-2xl sm:h-36 sm:w-32"
      />

      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
        <div className="flex gap-2">
          <span className="font-heading text-3xl font-bold leading-none text-primary">“</span>
          <p className="line-clamp-4 text-sm leading-relaxed text-text sm:text-base">
            {testimonial.quote}
          </p>
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h4 className="truncate font-heading text-sm font-bold text-text">{testimonial.name}</h4>
            <p className="truncate text-xs text-muted">{testimonial.role}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="text-xs font-semibold text-text">
              {(Number(testimonial.rating) || 5).toFixed(1)}
            </span>
          </span>
        </div>
      </div>
    </button>
  );
}

export function SuccessStories() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const active = testimonials[activeIndex];

  // Right side ke 2 cards: active ke baad wale (loop me)
  const sideCards = testimonials.length > 1
    ? Array.from({ length: Math.min(2, testimonials.length - 1) }, (_, i) => {
      const index = (activeIndex + 1 + i) % testimonials.length;
      return { testimonial: testimonials[index], index };
    })
    : [];

  const selectStory = (index) => {
    setActiveIndex(index);
    setPlaying(false);
  };

  if (!active) return null;

  return (
    <section className="border-b border-line bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-light-alt px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
            <Sparkles className="h-3.5 w-3.5" /> Student success stories
          </div>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-5xl">
            Hear It From Our Learners
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Real experiences from students building their careers in digital marketing.
          </p>
          <div className="mx-auto mt-4 h-0.5 w-20 rounded-full bg-primary/60" />
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-6">
          <FeaturedVideo
            testimonial={active}
            isPlaying={playing}
            onPlay={() => setPlaying(true)}
          />

          {sideCards.length > 0 && (
            <div className="flex flex-col gap-5 lg:gap-6">
              {sideCards.map(({ testimonial, index }) => (
                <ReviewCard
                  key={testimonial.id}
                  testimonial={testimonial}
                  onSelect={() => selectStory(index)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-white px-6 py-2.5 text-sm font-semibold text-accent transition hover:bg-primary hover:text-white"
          >
            Watch More Success Stories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}