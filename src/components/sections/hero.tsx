"use client";

import React from 'react';
import Image from 'next/image';

/**
 * Hero Section
 * 
 * Features:
 * - Large atmospheric background image (dark misty mountain/cave)
 * - Centered headline "We Build AI Systems That Do Your Repetitive Work"
 * - Supporting text with ROI emphasis
 * - Pill-shaped "See How It Works" button
 * - Infinite auto-scrolling ticker of services/stack
 */

const TICKER_ITEMS = [
  { label: 'Remac', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png' },
  { label: 'UI UX', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png' },
  { label: 'AI Products', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png' },
  { label: 'Vercel', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png' },
  { label: 'Lovable', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png' },
  { label: 'SAAS', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png' },
];

const Hero = () => {
  return (
    <header 
      id="hero" 
      className="relative min-h-screen flex flex-col items-center justify-between pt-[100px] md:pt-[120px] pb-12 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-black/40 z-10" aria-hidden="true" />
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/iIwRlnXwPTji7VTnSbUcPjYiaOI-2.png"
          alt="Atmospheric landscape with misty mountain cave"
          fill
          priority
          className="object-cover object-center w-full h-full opacity-60"
          sizes="100vw"
        />
        {/* Cinematic Gradient Fade to Bottom */}
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#0a0a0a] to-transparent z-15" />
      </div>

      {/* Main Content */}
      <div className="container relative z-20 flex flex-col items-center text-center px-6 max-w-[900px]">
        <h1 className="text-h1 mb-8 text-white max-w-[800px] mx-auto tracking-[-0.04em]">
          We Build AI Systems That Do Your Repetitive Work
        </h1>
        
        <div className="space-y-4 mb-10 text-muted-foreground text-body-lg max-w-[650px] mx-auto font-light">
          <p>Stop wasting hours on manual tasks.</p>
          <p>
            We build intelligent products and automated systems tailored for businesses outside the tech bubble delivering real ROI in weeks, not months
          </p>
        </div>

        <a 
          href="https://cal.com/localdev/30min" 
          className="btn-primary inline-flex items-center justify-center px-8 py-4 text-base font-medium transition-all hover:scale-105"
        >
          See How It Works
        </a>
      </div>

      {/* Ticker & Scroll Section */}
      <div className="w-full relative z-20 mt-auto pt-20">
        {/* Scroll Indicator */}
        <div className="flex flex-col items-center gap-2 mb-16 opacity-60 animate-pulse">
          <div className="w-[1px] h-10 bg-white/20 relative">
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <p className="text-[10px] uppercase tracking-widest font-medium text-white/50">Scroll to explore</p>
        </div>

        {/* Marquee Ticker */}
        <div className="relative w-full overflow-hidden py-10 border-y border-white/[0.05] bg-black/20 backdrop-blur-sm">
          <div className="flex whitespace-nowrap animate-marquee">
            {/* Double the list for seamless loop */}
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-x-3 px-10 md:px-16 group"
              >
                <div className="w-6 h-6 relative opacity-50 contrast-125 saturate-0 group-hover:opacity-100 transition-opacity">
                  <Image src={item.icon} alt={item.label} fill className="object-contain" />
                </div>
                <span className="text-[15px] font-medium tracking-wide text-white/40 group-hover:text-white/80 transition-colors uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </header>
  );
};

export default Hero;