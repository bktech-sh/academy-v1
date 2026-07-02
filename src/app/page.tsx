import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WhyUs } from "@/components/why-us";
import { Programs } from "@/components/programs";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { CtaBanner } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-brand-700 focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <WhyUs />
        <Programs />
        <Stats />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
