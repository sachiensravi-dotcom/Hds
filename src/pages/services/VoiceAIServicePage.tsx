import PageShell from "../../components/site/PageShell";
import { Container } from "../../components/site/ui";
import TiltCard from "../../imports/TiltCard";

export default function VoiceAIServicePage() {
  return (
    <PageShell cta={{ title: "Want intelligent AI voice agents?", highlightWord: "AI voice agents" }}>

      {/* Hero and Details container */}
      <Container className="flex flex-col items-start py-14 lg:py-20">
        <p className="font-['Inter_Tight',sans-serif] font-normal text-[#ffa62a] text-[13px] lg:text-[16px] uppercase tracking-widest mb-[16px]">
          Service / Conversational AI
        </p>
        <h1 className="font-['Inter_Tight',sans-serif] text-[34px] sm:text-[44px] lg:text-[48px] leading-tight font-normal mb-[24px]">
          Voice AI & Conversational Agents
        </h1>
        <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] lg:text-[18px] max-w-[850px] mb-10 lg:mb-16 leading-relaxed">
          Deploy custom-trained, intelligent voice and chat agents that answer phone support, pre-qualify inbound inquiries, resolve FAQs, and directly book qualified appointments on your CRM calendar 24/7.
        </p>

        {/* 3 Core Value Cards */}
        <div className="grid gap-4 md:grid-cols-3 md:gap-6 w-full items-stretch mb-14 lg:mb-20">
          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              01 / Voice
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Inbound Call Agents
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Custom conversational AI bots that answer phone calls within seconds, speak naturally, and pre-qualify prospects based on custom business scripts.
            </p>
          </TiltCard>

          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              02 / Support
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Live Chat & SMS Bots
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Answer FAQs and handle queries on your website and text messages immediately, driving visitors to take action without wait times.
            </p>
          </TiltCard>

          <TiltCard className="border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
            <span className="font-['Inter_Tight',sans-serif] text-[#ffa62a] text-[14px] uppercase mb-[12px] tracking-wide">
              03 / Booking
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px]">
              Automated Scheduling
            </h2>
            <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed">
              Integrate voice bots directly with your CRM calendars to schedule meetings, update customer profiles, and trigger confirmation sequences.
            </p>
          </TiltCard>
        </div>

        {/* The AI Agent Framework */}
        <div className="w-full border-t border-[#2d2d2d] pt-14 lg:pt-20 mb-14 lg:mb-20">
          <h2 className="font-['Inter_Tight',sans-serif] text-[28px] lg:text-[36px] font-normal mb-[16px] text-white">
            The AI Agent Framework
          </h2>
          <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] max-w-[650px] mb-8 lg:mb-12">
            We build and train specialized AI modules that act as fully autonomous receptionists and sales support agents.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:gap-10 w-full">
            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Natural Voice Synthesis
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  We train voice bots using premium text-to-speech engines that speak with natural cadences, realistic breath pauses, and professional tones.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Contextual Knowledge Bases
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  We build deep information hubs containing business policies, FAQs, and service pricing so the bot always responds accurately without hallucinating.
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
                  CRM API Integrations
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  Connect AI bots directly to GHL to create contact profiles, read booking availability in real-time, write appointments, and tag customer accounts.
                </p>
              </div>
            </div>

            <div className="flex gap-[20px] items-start">
              <div className="p-[10px] rounded-[6px] bg-[rgba(255,166,42,0.05)] border border-[rgba(255,166,42,0.1)] text-[#ffa62a] mt-[4px]">
                <svg className="size-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              <div>
                <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-white mb-[8px]">
                  Escalation Call Routing
                </h3>
                <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                  Configure smart routing rules so if the bot encounters a complex question or high-value buyer, it live-transfers the call to a human agent.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Agents We Deploy */}
        <div className="w-full border-t border-[#2d2d2d] pt-14 lg:pt-20">
          <h2 className="font-['Inter_Tight',sans-serif] text-[28px] lg:text-[36px] font-normal mb-[16px] text-white">
            AI Agents We Deploy
          </h2>
          <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] max-w-[650px] mb-8 lg:mb-12">
            We engineer conversational assistants tailored to the communication channel your clients prefer most.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                24/7 Inbound Phone Assistants
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Answer after-hours calls, resolve basic FAQs, capture lead details, and book calendar appointments without receptionist overhead.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                SMS/Text Booking Agents
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                AI chat agents that conversationally message back-and-forth with prospects over SMS to answer pricing queries and book consultations.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Website Interactive Chatbots
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Deploy smart chat widgets on your website that interact with visitors, guide them to pages, qualify intent, and capture emails.
              </p>
            </TiltCard>

            <TiltCard className="border border-[#2d2d2d] p-6 lg:p-7 rounded-[6px] bg-[rgba(255,255,255,0.01)] hover:border-[#ffa62a] transition-all duration-300 glow-card-gold">
              <h3 className="font-['Inter_Tight',sans-serif] text-[20px] text-[#ffa62a] mb-[12px] font-semibold">
                Outbound Callback Agents
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[15px] leading-relaxed">
                Trigger outbound voice calls from the AI agent immediately when a web form is submitted, achieving instant 'speed-to-lead' qualification.
              </p>
            </TiltCard>
          </div>
        </div>
      </Container>
    </PageShell>
  );
}
