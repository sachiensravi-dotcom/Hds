import { useState } from "react";
import svgPaths from "./svg-7qtkueje2v";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How long does it take to build a custom website?",
    answer: "Most projects are completed in less than a week, depending on the scope, features, and feedback process."
  },
  {
    question: "Do you use templates or pre-made designs?",
    answer: "No, we build everything custom from scratch in Figma and Webflow to match your brand and unique business needs perfectly."
  },
  {
    question: "Will my website work on mobile devices?",
    answer: "Absolutely. Every site we build is optimized for all screen sizes, from mobile phones to tablets and desktop screens."
  },
  {
    question: "Can I update the website myself after launch?",
    answer: "Yes, we build our sites on Webflow, which offers a simple editor that allows you to easily update text, images, and other content without touching any code."
  },
  {
    question: "Do you provide hosting and domain services?",
    answer: "We set up hosting and domain mapping for you during launch. Webflow provides ultra-fast, secure hosting backed by AWS and Fastly CDN."
  },
  {
    question: "Is SEO included in the website build?",
    answer: "Yes, basic on-site and technical SEO (site structure, fast loading times, meta tags, and image alt text) is built directly into every project we launch."
  },
  {
    question: "What happens after the website goes live?",
    answer: "We provide 30 days of free post-launch support to resolve any issues. We also offer monthly growth and maintenance packages to keep your site optimized."
  },
  {
    question: "How much does a custom website cost?",
    answer: "Pricing depends on the number of pages, scope of features, and custom requirements. Contact us to get an exact custom quote for your project."
  }
];

function LucidePlus({ isOpen }: { isOpen: boolean }) {
  return (
    <div className={`relative shrink-0 size-[20px] transition-transform duration-300 ${isOpen ? "rotate-45 text-[#ffa62a]" : "text-white"}`} data-name="lucide:plus">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="lucide:plus">
          <path d={svgPaths.p1c75eb80} id="Vector" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

export default function Section() {
  const [openIdx, setOpenIdx] = useState<number | null>(0); // First answer open by default

  return (
    <section className="border-t border-[#222] bg-[#141414] py-16 lg:py-24" data-name="Section">
      <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_720px] lg:gap-16 lg:px-10">
        <div>
          <p className="font-geist-mono text-[13px] uppercase tracking-widest text-[#989898] lg:text-[16px]">FAQs</p>
          <h2 className="mt-3 font-['Inter_Tight',sans-serif] text-[30px] leading-tight text-white lg:text-[40px]">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-[16px] leading-[1.5] text-[#989898]">Can't find your answer? Book a quick call and ask us directly.</p>
          <a
            href="#book"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-[17px] font-semibold text-[#141414] transition-colors hover:bg-[#ffa62a]"
          >
            Book a consult
          </a>
        </div>

        <div className="flex flex-col" data-name="faq list">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="border-b border-[#3b3b3b]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center gap-4 py-5 text-left lg:py-6"
                >
                  <span
                    className={`flex-1 font-['Inter_Tight',sans-serif] text-[16px] font-medium transition-colors ${isOpen ? "text-[#ffa62a]" : "text-white"}`}
                  >
                    {item.question}
                  </span>
                  <LucidePlus isOpen={isOpen} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="font-['Inter_Tight',sans-serif] text-[16px] leading-[1.5] text-[#989898]">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
