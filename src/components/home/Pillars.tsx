import { Code2, Palette, Search } from "lucide-react";
import { Container, Eyebrow, SectionTitle } from "../site/ui";

const PILLARS = [
  {
    icon: Palette,
    title: "Custom design",
    body: "Original websites built around your brand, not adapted from a generic template.",
  },
  {
    icon: Code2,
    title: "Professional development",
    body: "Clean builds, smooth user experience, and modern site structure that supports performance.",
  },
  {
    icon: Search,
    title: "Search-ready foundation",
    body: "SEO and AEO considerations built into the website so your visibility can grow with it.",
  },
];

export default function Pillars() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,560px)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>The complete website package</Eyebrow>
            <SectionTitle className="mt-3">
              Websites first. <span className="text-gold-gradient font-semibold">Growth</span> built in.
            </SectionTitle>
          </div>
          <p className="text-[16px] leading-[1.6] text-[#989898]">
            A strong website is not just about appearance. It is a business asset. It should support how your brand
            is perceived, how users move through your content, and how your business gets found online. We focus on
            custom websites that are built with performance, usability, clarity, and long-term visibility in mind.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6 lg:mt-14">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="glow-card-gold group rounded-[10px] border border-[#2b2b2b] bg-white/[0.01] p-6 lg:p-7"
            >
              <span className="flex size-10 items-center justify-center rounded-[6px] bg-[#ffa62a] text-[#462c07] transition-transform group-hover:scale-105">
                <Icon className="size-5" strokeWidth={2} />
              </span>
              <h3 className="mt-6 text-[22px] font-medium leading-tight text-white lg:mt-10 lg:text-[28px]">{title}</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-[#989898] lg:text-[16px]">{body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
