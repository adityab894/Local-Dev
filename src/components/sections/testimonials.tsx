"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Testimonials Component
 * 
 * A pixel-perfect clone of the testimonials section.
 * Features a dark atmospheric theme, horizontal scrolling cards,
 * and custom navigation controls.
 */

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  pagination: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "I’ve tested countless AI tools, but this one feels different — less like software, more like a guide that clears the fog in my projects.",
    author: "Sophia M.",
    role: "Product Designer",
    pagination: "1/4",
  },
  {
    quote: "Within days, it streamlined my workflow. The balance of precision and inspiration it offers is unlike anything I’ve seen.",
    author: "David K",
    role: "Indie Hacker",
    pagination: "2/4",
  },
  {
    quote: "At first I was skeptical. But the clarity it brings into complex problems feels almost like working with a second brain.",
    author: "Aria L.",
    role: "Researcher",
    pagination: "3/4",
  },
  {
    quote: "It doesn’t just answer — it reframes. Every interaction feels like it points me toward a clearer path.",
    author: "Ethan R.",
    role: "Entrepreneur",
    pagination: "4/4",
  },
];

export default function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      checkScroll();
    }
    return () => container?.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section 
      id="testimonials" 
      className="relative w-full py-[120px] px-6 bg-background overflow-hidden selection:bg-white selection:text-black"
    >
      <div className="max-width-[1200px] mx-auto flex flex-col items-start">
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground opacity-50" />
          <span className="text-[14px] font-medium tracking-[0.05em] uppercase text-muted-foreground opacity-80">
            Testimonials
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-[48px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.02em] text-white mb-20 max-w-[600px]">
          What others whisper <span className="text-muted-foreground opacity-60">about the experience</span>
        </h2>

        {/* Slider Container */}
        <div className="w-full relative">
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-12 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((item, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-full sm:w-[400px] h-[320px] p-10 border border-white/[0.08] bg-[#0a0a0a] rounded-[16px] flex flex-col justify-between snap-start"
              >
                <p className="text-[20px] leading-[1.5] text-white font-normal opacity-90">
                  “{item.quote}”
                </p>
                
                <div className="flex items-end justify-between border-t border-white/[0.05] pt-6">
                  <div>
                    <h4 className="text-[16px] font-medium text-white mb-1">
                      {item.author}
                    </h4>
                    <p className="text-[14px] text-muted-foreground">
                      {item.role}
                    </p>
                  </div>
                  <span className="text-[12px] font-medium text-muted-foreground/40 tabular-nums">
                    {item.pagination}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 absolute -bottom-4 right-0 mt-8">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`p-3 rounded-full border transition-all duration-300 flex items-center justify-center
                ${canScrollLeft 
                  ? "border-white/20 text-white hover:bg-white/10" 
                  : "border-white/5 text-white/20 cursor-not-allowed"
                }`}
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`p-3 rounded-full border transition-all duration-300 flex items-center justify-center
                ${canScrollRight 
                  ? "border-white/20 text-white hover:bg-white/10" 
                  : "border-white/5 text-white/20 cursor-not-allowed"
                }`}
              aria-label="Next testimonial"
            >
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}