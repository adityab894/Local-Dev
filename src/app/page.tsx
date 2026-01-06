import Navigation from "@/components/sections/navigation";
import Hero from "@/components/sections/hero";
import Bottlenecks from "@/components/sections/bottlenecks";
import Solutions from "@/components/sections/solutions";
import Gains from "@/components/sections/gains";
import Workflow from "@/components/sections/workflow";
import Testimonials from "@/components/sections/testimonials";
import CTA from "@/components/sections/cta";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <Bottlenecks />
        <Solutions />
        <Gains />
        <Workflow />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
