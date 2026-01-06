import React from 'react';
import Image from 'next/image';
import { MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react';

const Solutions = () => {
  return (
    <section 
      id="how-it-works" 
      className="relative w-full overflow-hidden bg-[#000000] py-[120px] px-6 lg:px-[24px]"
    >
      <div className="container mx-auto max-w-[1200px]">
        {/* Header Section */}
        <div className="mb-[64px] flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
            <div className="h-1.5 w-1.5 rounded-full bg-white/60" />
            <span className="text-[14px] font-medium uppercase tracking-[0.05em] text-[#a1a1a1]">
              What We Do
            </span>
          </div>
          <h2 className="text-h2 max-w-[800px] text-white">
            Custom AI Products. Built for Your Business Reality.
          </h2>
        </div>

        {/* Split Content Grid */}
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2 lg:gap-[80px]">
          
          {/* Left Side: Diagram/Image */}
          <div className="relative aspect-[16/14] w-full overflow-hidden rounded-[16px] border border-white/10 bg-[#0a0a0a]">
            {/* The image component based on assets provided */}
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/19c50e9d-026e-4e57-899f-dee3ca6f1ee6-focused-instance-129676-framer-app/assets/images/MtAPMlFG7WjGMRMvNEtWXiIXeI-6.jpg"
              alt="Intelligent Automation Systems Diagram"
              fill
              className="object-cover opacity-80 transition-opacity hover:opacity-100"
              priority
            />
            
            {/* Overlay Text to match screenshot detail */}
            <div className="absolute inset-0 flex flex-col justify-start p-8">
              <h3 className="text-[20px] font-medium text-white">Intelligent Automation Systems</h3>
              <p className="mt-2 max-w-[300px] text-[14px] leading-relaxed text-[#a1a1a1]">
                Connect your existing tools (Excel, WhatsApp, Email, ERP) to create seamless, automated workflows that run 24/7.
              </p>
            </div>
          </div>

          {/* Right Side: Features List */}
          <div className="flex flex-col gap-[32px]">
            {/* Feature 1 */}
            <div className="group relative border-l-2 border-white/20 pl-6 transition-colors hover:border-white">
              <div className="mb-3 flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-white/80" />
                <h3 className="text-[20px] font-medium text-white">Intelligent Automation Systems</h3>
              </div>
              <p className="text-[16px] leading-[1.6] text-[#a1a1a1]">
                Connect your existing tools (Excel, WhatsApp, Email, ERP) to create seamless, automated workflows that run 24/7.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative border-l-2 border-transparent pl-6 transition-colors hover:border-white/20">
              <div className="mb-3 flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-white/50 group-hover:text-white/80 transition-colors" />
                <h3 className="text-[20px] font-medium text-white/80 group-hover:text-white transition-colors">Custom AI Agents & Staff</h3>
              </div>
              <p className="text-[16px] leading-[1.6] text-[#a1a1a1]">
                Deploy virtual employees trained on your data to handle support, sales, operations, or HR tasks without sleep.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative border-l-2 border-transparent pl-6 transition-colors hover:border-white/20">
              <div className="mb-3 flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-white/50 group-hover:text-white/80 transition-colors" />
                <h3 className="text-[20px] font-medium text-white/80 group-hover:text-white transition-colors">Bespoke Internal Tools</h3>
              </div>
              <p className="text-[16px] leading-[1.6] text-[#a1a1a1]">
                Stop using generic software. We build custom dashboards and apps that solve your unique business problems perfectly.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Small Text */}
        <div className="mt-16 text-center lg:text-left">
          <p className="text-[14px] text-[#525252]">
            Custom AI Products. Built for Your Business Reality.
          </p>
        </div>
      </div>

      {/* Background Noise Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]" 
        style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }}
      />
    </section>
  );
};

export default Solutions;