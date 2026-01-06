import React from 'react';
import Image from 'next/image';

/**
 * Bottlenecks Section
 * 
 * High-level design:
 * - Theme: Dark (#000000 background, #0a0a0a surface)
 * - Typography: Inter (600 for H1, 500 for H2/H3, 400 for Body)
 * - Spacing: 120px vertical padding
 */

const Bottlenecks = () => {
  const cards = [
    {
      title: 'The "Data Entry" Trap',
      description: '"Moving data between emails, PDFs, and spreadsheets manually? Stop paying smart people to do robot work',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/zMLOPc5U79JDxARrfh9MMpBgx0-3.png',
      alt: 'Atmospheric visual representing data entry trap'
    },
    {
      title: 'The "Inbox" Overload',
      description: 'Drowning in customer queries, vendor updates, or internal requests? Let AI handle the first 90%',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/WnZxmZNzpiGmuAqHQRoMLVTDL0-4.png',
      alt: 'Atmospheric visual representing inbox overload'
    },
    {
      title: 'The "Visibility" Gap',
      description: 'Waiting for weekly reports to know your numbers? Get real-time answers from your data instantly.',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/F0aP5BuIgLAFohzEGd7R9UmSg0-5.png',
      alt: 'Atmospheric visual representing visibility gap'
    }
  ];

  return (
    <section 
      id="about" 
      className="relative flex flex-col items-center justify-start w-full py-[120px] px-6 bg-black overflow-hidden"
    >
      {/* Noise Overlay is handled globally in body::before per globals.css */}

      <div className="container max-w-[1200px] flex flex-col items-center">
        
        {/* Badge / Intro */}
        <div className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] group">
          <div className="w-1.5 h-1.5 rounded-full bg-white/40 group-hover:bg-white transition-colors duration-300" />
          <span className="text-[14px] font-medium tracking-[0.05em] uppercase text-[#a1a1a1]">
            Introducing localDev
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-h2 text-center text-white mb-24 max-w-[800px]">
          If You Can Describe It, We Can Automate It.
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-20">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className="group flex flex-col bg-[#0a0a0a] rounded-[16px] border border-[rgba(255,255,255,0.1)] overflow-hidden transition-all duration-500 hover:border-white/20"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  priority={index === 0}
                />
                {/* Visual Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-40" />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col gap-4">
                <h3 className="text-[24px] font-medium leading-[1.4em] text-white">
                  {card.title}
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#a1a1a1]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <div className="max-w-[700px] text-center">
          <p className="text-[18px] md:text-[20px] font-normal leading-[1.6] text-[#a1a1a1]">
            These inefficiencies aren&apos;t just annoying. They are the bottleneck to your growth.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Bottlenecks;