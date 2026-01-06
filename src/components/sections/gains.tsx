import React from 'react';
import { Hourglass, Target, Zap, Layout, ShieldCheck, TrendingUp } from 'lucide-react';

const GainsSection = () => {
  const gains = [
    {
      icon: <Hourglass className="w-5 h-5 text-zinc-100" />,
      title: "Rapid Results",
      description: "From idea to working prototype in just 14 days — no long waits."
    },
    {
      icon: <Target className="w-5 h-5 text-zinc-100" />,
      title: "ROI First",
      description: "Every decision is driven by business impact, not just tech choices."
    },
    {
      icon: <Zap className="w-5 h-5 text-zinc-100" />,
      title: "Custom Built",
      description: "Solutions tailored to your exact workflows, goals, and scale."
    },
    {
      icon: <Layout className="w-5 h-5 text-zinc-100" />,
      title: "Tech Handled",
      description: "We manage the entire technical stack so you can focus on growth."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-zinc-100" />,
      title: "Fast Validation",
      description: "Test ideas early, reduce risk, and iterate before heavy investment."
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-zinc-100" />,
      title: "Growth Partner",
      description: "We don’t disappear after delivery, we grow with your business."
    }
  ];

  return (
    <section className="bg-black py-[120px] px-6 md:px-12 flex justify-center items-center">
      <div className="max-w-[1200px] w-full">
        {/* Subtitle/Label */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-zinc-600" />
          <span className="text-[14px] font-medium uppercase tracking-[0.05em] text-[#a1a1a1]">
            Explore Our Solutions
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-[clamp(2.5rem,5vw,3rem)] font-medium leading-[1.2] text-white mb-6 max-w-2xl tracking-tight">
          We Speak Business, Not Just Code.
        </h2>

        {/* Secondary Headline */}
        <p className="text-[18px] text-[#a1a1a1] mb-16">
          What the client GAINS by choosing LocalDev Studio –
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gains.map((gain, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-[#0a0a0a] border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col items-start gap-4"
            >
              <div className="p-3 rounded-lg bg-zinc-900 border border-white/[0.05] group-hover:scale-110 transition-transform duration-300">
                {gain.icon}
              </div>
              
              <div className="mt-2">
                <h3 className="text-[18px] font-medium text-white mb-3">
                  {gain.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#a1a1a1]">
                  {gain.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GainsSection;