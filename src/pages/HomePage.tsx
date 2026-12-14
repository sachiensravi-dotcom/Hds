import { useEffect } from "react";
import SiteNav from "../components/site/SiteNav";
import Hero from "../components/home/Hero";
import Pillars from "../components/home/Pillars";
import Clients from "../components/home/Clients";
import Services from "../components/home/Services";
import Testimonials from "../components/site/Testimonials";
import Blog from "../components/home/Blog";
import Founder from "../components/home/Founder";
import Cta from "../components/site/Cta";
import Footer from "../components/site/Footer";

/** Fully responsive homepage. Root renders it without the 1440px zoom wrapper. */
export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-[#141414] font-['Inter_Tight',sans-serif] text-white antialiased">
      <SiteNav />
      <main>
        <Hero />
        <Clients />
        <Pillars />
        <Services />
        <Testimonials />
        <Founder />
        <Blog />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
