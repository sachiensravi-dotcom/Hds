import { useState, useEffect, useRef } from "react";

const steps = [
  {
    label: "01. Discovery & Planning",
    desc: "We start by understanding your business, goals, and vision. This helps us create a clear plan for your website that aligns with your needs and future growth."
  },
  {
    label: "02. Design & Feedback",
    desc: "We craft custom, modern UI layouts tailored to your brand identity. You get direct revision cycles to make sure the style matches your expectation perfectly."
  },
  {
    label: "03. Development & Testing",
    desc: "We build your custom website using high-performance clean code. Every module, form, and page is thoroughly tested for performance, responsiveness, and speed."
  },
  {
    label: "04. Launch & Ongoing Support",
    desc: "We deploy your new website to fast hosting and configure SSL, domain settings, and SEO. We stay with you to provide ongoing optimization and scale support."
  }
];

export default function Section() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 6000); // cycle every 6 seconds
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleTabClick = (idx: number) => {
    setActiveIndex(idx);
    startTimer(); // reset timer on manual click
  };

  return (
    <section className="bg-[#141414] py-16 lg:pb-20 lg:pt-[100px]" data-name="Section">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <p className="font-geist-mono text-[13px] lg:text-[16px] uppercase tracking-widest text-[#989898]">Our process</p>

        {/* Step descriptions share one grid cell so the height never jumps */}
        <div className="mt-6 grid max-w-[1000px]">
          {steps.map((step, idx) => (
            <p
              key={idx}
              aria-hidden={activeIndex !== idx}
              className={`[grid-area:1/1] font-['Inter_Tight',sans-serif] text-[22px] leading-snug text-white transition-all duration-500 sm:text-[28px] lg:text-[36px] lg:leading-relaxed ${
                activeIndex === idx ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
              }`}
            >
              {step.desc}
            </p>
          ))}
        </div>

        {/* Steps: 2x2 grid on phones, one row with a sliding progress bar on desktop */}
        <div className="relative mt-10 lg:mt-16 lg:pt-6" role="tablist" aria-label="Process steps">
          <div className="absolute left-0 top-0 hidden h-[3px] w-full bg-white/10 lg:block" />
          <div
            className="absolute top-0 hidden h-[3px] bg-[#ffa62a] transition-all duration-500 lg:block"
            style={{ width: "25%", left: `${activeIndex * 25}%` }}
          />
          <div className="grid grid-cols-2 gap-3 lg:flex lg:gap-0">
            {steps.map((step, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                onClick={() => handleTabClick(idx)}
                className={`border-t-2 pt-3 text-left font-geist-mono text-[12px] font-medium uppercase leading-snug transition-colors lg:flex-1 lg:border-t-0 lg:pt-0 lg:text-[16px] ${
                  activeIndex === idx ? "border-[#ffa62a] text-white" : "border-white/10 text-[#8f8f8f] hover:text-white"
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
