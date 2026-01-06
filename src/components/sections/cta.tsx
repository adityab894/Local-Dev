import React from 'react';
import Image from 'next/image';

const CTASection = () => {
  return (
    <section className="relative w-full py-[120px] px-6 bg-[#000000]">
      <div className="container mx-auto max-w-[1200px]">
        {/* Background Wrapper with Rounded Corners */}
        <div className="relative w-full h-[400px] md:h-[480px] lg:h-[520px] rounded-[16px] overflow-hidden group">
          
          {/* Background Image - The "Cave" Atmospheric Visual */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/iIwRlnXwPTji7VTnSbUcPjYiaOI-2.png"
              alt="Atmospheric Cave with AI Light"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            {/* Grainy/Noise Overlay for Cinematic Effect */}
            <div className="absolute inset-0 bg-black/20 mix-blend-overlay opacity-40 pointer-events-none" 
                 style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} 
            />
            {/* Gradient Mask to ensure text readability if needed */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent lg:hidden" />
          </div>

          {/* Content Container */}
          <div className="relative z-10 w-full h-full flex flex-col justify-center items-start px-8 md:px-16 lg:px-20 max-w-[800px]">
            <h2 
              className="text-[#ffffff] font-semibold leading-[1.1] tracking-[-0.04em] mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}
            >
              Step into the future<br />guided by AI clarity
            </h2>
            
            <p className="text-[#a1a1a1] text-lg md:text-xl lg:text-2xl max-w-[500px] leading-[1.6] mb-10">
              You don&apos;t need to be a tech company to have tech superpowers. Let&apos;s discuss your biggest bottleneck today.
            </p>

            <a 
              href="https://cal.com/localdev/30min"
              className="inline-flex items-center justify-center bg-white text-black px-8 py-4 rounded-full font-medium text-base transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
            >
              Book Your call now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;