import PageShell from "../../components/site/PageShell";
import { Container } from "../../components/site/ui";
import TiltCard from "../../imports/TiltCard";

export default function WebsiteServicePage() {
  return (
    <PageShell cta={{ title: "Ready to build your online presence?", highlightWord: "online presence" }}>

      {/* Hero and Details container */}
      <Container className="flex flex-col items-start py-14 lg:py-20">
        <p className="font-['Inter_Tight',sans-serif] font-normal text-[#ffa62a] text-[13px] lg:text-[16px] uppercase tracking-widest mb-[16px]">
          Service / Design & Development
        </p>
        <h1 className="font-['Inter_Tight',sans-serif] text-[34px] sm:text-[44px] lg:text-[48px] leading-tight font-normal mb-[24px]">
          Custom Website Design & Development
        </h1>
        <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] lg:text-[18px] max-w-[850px] mb-10 lg:mb-16 leading-relaxed">
          From sleek and trendy designs to seamless functionality, we deliver to your needs. Our expert team of designers combines creative flair with technical expertise to deliver custom websites that capture the essence of your business. We build completely custom sites from scratch, driving organic engagement, establishing trust, and fostering growth.
        </p>

        {/* 3 Core Value Cards */}
        <div className="grid gap-4 md:grid-cols-3 md:gap-6 w-full items-stretch mb-14 lg:mb-20">
          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              01 / Originality
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Bespoke Custom UI
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              We design every single layout block completely from scratch. No pre-made templates or recycled themes. Your site will reflect your unique positioning and communicate trust.
            </p>
          </TiltCard>

          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              02 / Conversion
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Conversion Focus
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Every design detail is structured to guide visitors toward booked consultations. Clear CTAs, interactive calculator steps, and optimized contact funnels drive organic conversions.
            </p>
          </TiltCard>

          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              03 / Performance
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              High-Speed Execution
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Clean, search-ready markup built with industry-standard practices. We optimize assets, script loads, and structure styles so your pages load in fractions of a second.
            </p>
          </TiltCard>
        </div>

        {/* The Codebase & Design System */}
        <div className="w-full border-t border-[#2d2d2d] pt-14 lg:pt-20 mb-14 lg:mb-20">
          <h2 className="font-['Inter_Tight',sans-serif] text-[28px] lg:text-[36px] font-normal mb-[16px] text-white">
            The Codebase & Design System
          </h2>
          <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] max-w-[650px] mb-8 lg:mb-12">
            We deploy strict visual guidelines and code optimization standards to ensure your site is secure, responsive, and easy to maintain.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:gap-10 w-full">
            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Typography & Visual Rhythm
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  We select premium, custom typography stacks and layout grids that align with your branding. This establishes instantly readable, authoritative hierarchy.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.344l3-3m0 0l3 3m-3-3v12" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Tailored HSL Color Palettes
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  We avoid standard browser colors. We curate custom dark modes and brand-themed gradients that look premium, modern, and visually stunning.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Clean Semantic Markup
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  We write custom, semantic HTML5 structure with zero bloat. This allows search engine indexers and accessibility tools to parse your pages effortlessly.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Modern Micro-Animations
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  Subtle, hardware-accelerated animations (hover glows, float keyframes, 3D card tilt) create a modern, dynamic browsing experience.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Websites We Build */}
        <div className="w-full border-t border-[#2d2d2d] pt-14 lg:pt-20">
          <h2 className="font-['Inter_Tight',sans-serif] text-[28px] lg:text-[36px] font-normal mb-[16px] text-white">
            Websites We Build
          </h2>
          <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] max-w-[650px] mb-8 lg:mb-12">
            We construct original digital frameworks customized to your target audience and user experience goals.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Corporate & Authority Sites
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Professional multi-page websites designed to establish market authority, display case studies, detail service lines, and capture inbound corporate contracts.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Local Service Business Sites
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                High-conversion websites tailored for local businesses (barbers, salons, builders, cafes) featuring booking integrations, map listings, and review links.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Interactive SaaS Landing Sites
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Sleek tech and software landing sites featuring animated product tours, interactive comparison lists, pricing grids, and signup funnels.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                E-commerce Brand Stores
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Premium online shops built for smooth shopping experiences, featuring high-speed product catalogs, cart micro-interactions, and secure checkouts.
              </p>
            </TiltCard>
          </div>
        </div>
      </Container>
    </PageShell>
  );
}
