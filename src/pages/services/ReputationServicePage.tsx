import PageShell from "../../components/site/PageShell";
import { Container } from "../../components/site/ui";
import TiltCard from "../../imports/TiltCard";

export default function ReputationServicePage() {
  return (
    <PageShell cta={{ title: "Ready to capture positive feedback automatically?", highlightWord: "positive feedback" }}>

      {/* Hero and Details container */}
      <Container className="flex flex-col items-start py-14 lg:py-20">
        <p className="font-['Inter_Tight',sans-serif] font-normal text-[#ffa62a] text-[13px] lg:text-[16px] uppercase tracking-widest mb-[16px]">
          Service / Reputation
        </p>
        <h1 className="font-['Inter_Tight',sans-serif] text-[34px] sm:text-[44px] lg:text-[48px] leading-tight font-normal mb-[24px]">
          Reputation Management
        </h1>
        <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] lg:text-[18px] max-w-[850px] mb-10 lg:mb-16 leading-relaxed">
          Automate review request cycles to capture 5-star customer feedback, display testimonials dynamically on your website, and significantly boost your local search visibility.
        </p>

        {/* 3 Core Value Cards */}
        <div className="grid gap-4 md:grid-cols-3 md:gap-6 w-full items-stretch mb-14 lg:mb-20">
          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              01 / Review
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Automated Requests
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Trigger automated SMS and email review invitations immediately after a project is marked completed, capturing positive customer feedback seamlessly.
            </p>
          </TiltCard>

          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              02 / Protection
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Feedback Filtering
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Direct unhappy customers to a private feedback form first, letting you resolve customer service issues internally before they post public reviews.
            </p>
          </TiltCard>

          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              03 / SEO
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Google Maps Ranking
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Generate a steady stream of authentic reviews to improve prominence in Google Maps search results, driving organic local discovery and trust.
            </p>
          </TiltCard>
        </div>

        {/* The Reputation Architecture */}
        <div className="w-full border-t border-[#2d2d2d] pt-14 lg:pt-20 mb-14 lg:mb-20">
          <h2 className="font-['Inter_Tight',sans-serif] text-[28px] lg:text-[36px] font-normal mb-[16px] text-white">
            The Reputation Architecture
          </h2>
          <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] max-w-[650px] mb-8 lg:mb-12">
            We deploy real-time feedback loops and widgets designed to continuously collect and display 5-star social proof.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:gap-10 w-full">
            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Instant Webhook Triggers
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  Connect review campaigns directly to your CRM, project management, or POS software to launch review requests immediately upon project close.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Dual-Channel Campaigns
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  Reach customers on their preferred platforms with coordinated review request flows utilizing both text message and email channels.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Testimonial Showcase Widgets
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  Embed dynamic review widgets on your landing pages that automatically sync and showcase your latest positive client reviews.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Negative Feedback Intercept
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  Route low ratings privately to a service desk form first, allowing you to resolve disputes and address complaints before public posting.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Reputation Actions We Implement */}
        <div className="w-full border-t border-[#2d2d2d] pt-14 lg:pt-20">
          <h2 className="font-['Inter_Tight',sans-serif] text-[28px] lg:text-[36px] font-normal mb-[16px] text-white">
            Reputation Actions We Implement
          </h2>
          <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] max-w-[650px] mb-8 lg:mb-12">
            We build and optimize review capture frameworks designed to scale authority automatically.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Google Review Automations
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Connect your Google Business Profile and set up SMS/email prompts that guide satisfied clients straight to your Google Maps review link.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Private Feedback Portals
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Create mobile-friendly review filtering landing pages that ask customers to rate their experience before directing them to external public profiles.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Onsite Social Proof Widgets
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Install beautifully styled review display sliders on your main pages that sync with live platforms to build instant customer trust.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Local Citation Audits
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Clean up name, address, and phone number (NAP) listings across online directories to support local search authority and map rankings.
              </p>
            </TiltCard>
          </div>
        </div>
      </Container>
    </PageShell>
  );
}
