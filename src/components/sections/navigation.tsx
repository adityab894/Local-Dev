"use client";

import React from "react";
import Image from "next/image";

/**
 * Navigation Component
 * 
 * Features:
 * - Transparent sticky background with glassmorphism (backdrop-filter: blur(10px))
 * - Logo with "localDev studio" branding
 * - Centered navigation links (Bottlenecks, Solutions, Workflow, Testimonials)
 * - "Get Started" call-to-action button
 */
export default function Navigation() {
  const navLinks = [
    { label: "Bottlenecks", href: "#about" },
    { label: "Solutions", href: "#how-it-works" },
    { label: "Workflow", href: "#workflow" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-center pointer-events-none">
      <div className="w-full flex justify-center px-6 py-4">
        <div className="glass pointer-events-auto rounded-full px-6 py-3 flex items-center justify-between w-full max-w-[1200px] border border-white/10">
          
          {/* Logo Section */}
          <a 
            href="/" 
            className="flex items-center gap-2 group transition-opacity duration-300 hover:opacity-80"
          >
            <div className="relative w-[30px] h-[30px]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png"
                alt="localDev studio logo"
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
            <span className="text-white text-[20px] font-medium tracking-tight font-sans">
              localDev studio
            </span>
          </a>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[14px] font-medium text-[#a1a1a1] hover:text-white transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex items-center">
            <a
              href="https://cal.com/localdev/30min"
              className="bg-white text-black text-[14px] font-medium px-5 py-2.5 rounded-full transition-all duration-300 hover:bg-opacity-90 active:scale-95 shadow-sm"
            >
              Get Started
            </a>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay could go here if needed, but per instructions, we follow the desktop-centric design shown. */}
      
      <style jsx global>{`
        .glass {
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
      `}</style>
    </nav>
  );
}