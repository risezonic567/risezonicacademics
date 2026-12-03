"use client";

import { useState } from "react";
import { testimonials } from "@/data/testimonials";
import { ChevronLeft, ChevronRight, Star, Award, Play, Sparkles } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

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

function TestimonialVideo({ testimonial, isActive, isPlaying, onPlay }) {
  const videoId = getYouTubeId(testimonial.videoUrl);

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white p-1.5 shadow-sm sm:p-2">
      {isActive && isPlaying && videoId ? (
        <div className="relative mx-auto aspect-[9/16] w-full max-h-[520px] overflow-hidden rounded-lg bg-surface-2">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            title={testimonial.videoLabel}
          />
        </div>
      ) : videoId ? (
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Play ${testimonial.videoLabel}`}
          className="group relative mx-auto block aspect-[9/16] w-full max-h-[520px] overflow-hidden rounded-lg bg-surface-2 text-left"
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt={testimonial.videoLabel}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-accent/85 via-accent/10 to-black/10 transition-colors group-hover:from-accent/90" />
          <span className="absolute inset-x-2 top-2 rounded-md border border-white/50 bg-white/95 px-2 py-1.5 text-center text-[10px] font-bold leading-tight text-accent shadow-sm sm:inset-x-3 sm:top-3 sm:text-xs">
            {testimonial.videoLabel}
          </span>
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/95 text-accent shadow-lg transition-transform group-hover:scale-105 sm:h-12 sm:w-12">
            <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
          </span>
        </button>
      ) : (
        <div className="relative mx-auto flex aspect-[9/16] w-full max-h-[520px] items-center justify-center overflow-hidden rounded-lg border border-dashed border-primary/40 bg-light-alt p-3 text-center">
          <div>
            <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-accent shadow-sm">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            <p className="mt-3 text-xs font-bold leading-snug text-accent">{testimonial.videoLabel}</p>
            <p className="mt-1 text-[10px] leading-snug text-muted">Student video coming soon</p>
          </div>
        </div>
      )}
      <p className="px-1 pb-1 pt-2 text-center text-[10px] font-semibold leading-snug text-muted sm:text-xs">
        {testimonial.videoLabel}
      </p>
    </div>
  );
}

export function SuccessStories() {
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState(null);

  const handleSlideChange = (instance) => {
    setActiveIndex(instance.realIndex);
    setPlayingIndex(null);
  };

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
        </div>

        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_40px_rgba(15,118,110,0.08)]">
          <Swiper
            onSwiper={setSwiper}
            onSlideChange={handleSlideChange}
            slidesPerView={1}
            loop={testimonials.length > 1}
            className="!overflow-visible"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={testimonial.id}>
                <div className="grid md:grid-cols-2">
                  <div className="bg-surface-2 p-3 sm:p-5 md:p-6">
                    <TestimonialVideo
                      testimonial={testimonial}
                      isActive={activeIndex === index}
                      isPlaying={playingIndex === index}
                      onPlay={() => setPlayingIndex(index)}
                    />
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                    <div className="mb-5 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-light-alt px-3 py-1.5 text-xs font-bold text-accent">
                        <Award className="h-4 w-4 text-primary" /> {testimonial.lpa}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted">
                        {[...Array(Math.round(testimonial.rating))].map((_, starIndex) => (
                          <Star key={starIndex} className="h-3.5 w-3.5 fill-primary text-primary" />
                        ))}
                        <span className="ml-1">{Number(testimonial.rating).toFixed(1)}</span>
                      </span>
                    </div>

                    <blockquote className="text-base leading-relaxed text-text sm:text-lg">
                      “{testimonial.quote}”
                    </blockquote>

                    <div className="mt-7 flex items-center gap-3.5 border-t border-line pt-5">

                      <div className="min-w-0">
                        <h3 className="font-heading text-base font-bold text-text sm:text-lg">{testimonial.name}</h3>
                        <p className="mt-0.5 text-sm leading-snug text-muted">{testimonial.role}</p>
                        <p className="mt-1 text-xs font-medium text-accent">{testimonial.batch}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex items-center justify-between border-t border-line bg-surface px-5 py-3.5 sm:px-8">
            <div className="flex items-center gap-1.5" aria-label="Choose a student story">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  aria-label={`Show story ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => swiper?.slideToLoop(index)}
                  className={`h-2 rounded-full transition-all ${index === activeIndex ? "w-7 bg-primary" : "w-2 bg-line hover:bg-primary/50"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous student story"
                onClick={() => swiper?.slidePrev()}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-muted transition hover:border-primary hover:text-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next student story"
                onClick={() => swiper?.slideNext()}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-muted transition hover:border-primary hover:text-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
