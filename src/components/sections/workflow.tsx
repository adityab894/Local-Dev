import React from "react";
import { Plus } from "lucide-react";

const Workflow = () => {
  const leftSteps = [
    { title: "Audit & Discovery", description: "We deep dive into your current processes to identify the most impactful automation opportunities." },
    { title: "Rapid Prototype", description: "Within 14 days, we build a functional proof of concept to validate the solution's ROI." },
    { title: "Build & Deploy", description: "We engineer the full system, integrate it with your tools, and launch it into production." },
  ];

  const rightSteps = [
    { title: "Scale & Support", description: "Post-launch, we monitor, refine, and scale the system as your business needs evolve." },
  ];

  return (
    <section
      id="workflow"
      className="relative w-full py-[120px] px-6 bg-[#0a0a0a]"
      style={{
        backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
        backgroundRepeat: "repeat",
        backgroundSize: "200px",
      }}
    >
      <div className="container mx-auto max-w-[1200px]">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#a1a1a1]" />
            <span className="text-[14px] font-medium tracking-[0.05em] uppercase text-[#a1a1a1]">
              Workflow
            </span>
          </div>
          <h2 className="text-[48px] font-medium leading-[1.2] tracking-[-0.02em] text-white mb-4">
            How It Works (The "Low Risk" Process)
          </h2>
          <p className="text-[16px] text-[#a1a1a1] opacity-80">
            A Simple Path to Automation
          </p>
        </div>

        {/* Workflow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
          {/* Left Column */}
          <div className="flex flex-col">
            {leftSteps.map((step, index) => (
              <div 
                key={index} 
                className="group border-t border-white/10 py-8 transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-[20px] font-medium text-white transition-opacity group-hover:opacity-80">
                    {step.title}
                  </h3>
                  <Plus className="w-5 h-5 text-white/40 group-hover:text-white/80 transition-all duration-300" />
                </div>
                {/* Accordion detail placeholder - usually hidden in UI but part of structure if active */}
                <div className="mt-4 max-h-0 overflow-hidden text-[#a1a1a1] text-[16px] leading-[1.6] transition-all duration-300 group-hover:max-h-20">
                  {step.description}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col">
            {rightSteps.map((step, index) => (
              <div 
                key={index} 
                className="group border-t border-white/10 py-8 transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-[20px] font-medium text-white transition-opacity group-hover:opacity-80">
                    {step.title}
                  </h3>
                  <Plus className="w-5 h-5 text-white/40 group-hover:text-white/80 transition-all duration-300" />
                </div>
                <div className="mt-4 max-h-0 overflow-hidden text-[#a1a1a1] text-[16px] leading-[1.6] transition-all duration-300 group-hover:max-h-20">
                  {step.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle bottom separator matches the aesthetic of subsequent sections */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default Workflow;