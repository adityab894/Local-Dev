import React from 'react';
import Image from 'next/image';
import { Twitter, Linkedin, Disc } from 'lucide-react';

/**
 * Footer component for localDev studio.
 * Implements a minimalistic dark layout with logo, tagline, social icons, and sitemap.
 */
const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <Twitter size={18} />, href: "#", label: "X" },
    { icon: <Disc size={18} />, href: "#", label: "Discord" },
    { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" },
  ];

  const navigationLinks = [
    { name: "Bottlenecks", href: "#about" },
    { name: "Solutions", href: "#how-it-works" },
    { name: "Workflow", href: "#faq" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  const logoAsset = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/2vhwL1yNQNePBULdvg6HInKP0ww-1.png";

  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-[rgba(255,255,255,0.1)] pt-[100px] pb-[80px]">
      <div className="container max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-8">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative w-[30px] h-[30px]">
                  <Image
                    src={logoAsset}
                    alt="localDev studio logo"
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </div>
                <h2 className="text-white text-[24px] font-medium tracking-tight font-sans">
                  localDev studio
                </h2>
              </div>
              <p className="text-[#a1a1a1] text-[16px] leading-[1.5] max-w-[280px]">
                Track every move, analyze your performance.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] text-[#a1a1a1] transition-all hover:text-white hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.05)]"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Attribution (Created by) */}
            <div className="flex items-center gap-2 mt-4 pt-10 border-t border-[rgba(255,255,255,0.05)] w-full lg:w-auto">
              <span className="text-[#737373] text-[14px]">Created by</span>
              <div className="flex items-center gap-1.5 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                <Image
                  src={logoAsset}
                  alt="localDev icon"
                  width={18}
                  height={18}
                />
                <span className="text-white text-[14px] font-medium">localDev studio</span>
              </div>
            </div>
          </div>

          {/* Spacer for large screens */}
          <div className="hidden lg:block lg:col-span-4"></div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 flex flex-col space-y-6">
            <h3 className="text-white text-[14px] font-medium uppercase tracking-[0.05em] font-sans">
              Navigation
            </h3>
            <ul className="flex flex-col space-y-4">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#a1a1a1] text-[16px] transition-colors hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;