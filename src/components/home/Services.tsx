import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import imgLanding from "../../imports/Section-3/7b3b1f695a64167cbdeb76511e04e62c2b378710.png";
import { Container, Eyebrow, SectionTitle } from "../site/ui";

const CARDS = [
  {
    to: "/services/website",
    title: "Custom Website Design & Development",
    body: "We design and develop custom websites that help businesses present themselves at a higher level online. Every site is built around your goals, your positioning, and the experience your audience needs.",
  },
  {
    to: "/services/website",
    title: "Website Redesigns",
    body: "If your current site feels outdated, unclear, or underwhelming, we can rebuild it into something more modern, strategic, and conversion-focused.",
  },
  {
    to: "/services/seo",
    title: "SEO-Ready Website Structure",
    body: "We build websites with clean structure, page hierarchy, content organization, and on-page fundamentals that support stronger search visibility over time.",
  },
  {
    to: "/services/seo",
    title: "AEO & Search Visibility Foundations",
    body: "As search continues to evolve, websites need to be structured for clarity, relevance, and discoverability. We build so your site is positioned for both traditional search and answer-driven search.",
  },
];

const cardCls =
  "glow-card-gold group flex flex-col rounded-[8px] border border-[#2b2b2b] bg-white/[0.015] p-6 transition-colors lg:p-8";

function CardHeading({ children }: { children: string }) {
  return (
    <h3 className="flex items-start justify-between gap-4 text-[20px] leading-snug text-white lg:text-[22px]">
      {children}
      <ArrowUpRight className="mt-1 size-5 shrink-0 text-[#5c5c5c] transition-colors group-hover:text-[#ffa62a]" />
    </h3>
  );
}

export default function Services() {
  return (
    <section className="border-t border-[#222] py-16 lg:py-24">
      <Container>
        <Eyebrow>What we do</Eyebrow>
        <SectionTitle className="mt-3 max-w-[700px]">The complete website package for your growth</SectionTitle>

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          <Link to="/services/landing-pages" className={cardCls}>
            <CardHeading>Landing Pages & Conversion-Focused Pages</CardHeading>
            <p className="mt-3 text-[15px] leading-relaxed text-[#989898]">
              We create focused pages for offers, services, and campaigns that help turn more visits into inquiries,
              calls, and customers.
            </p>
            <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[6px] border border-[#2b2b2b] lg:mt-auto lg:aspect-auto lg:h-[280px]">
              <img
                src={imgLanding}
                alt="Landing page shown on a phone"
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>

          <div className="grid gap-4 md:grid-cols-2 lg:col-span-2 lg:gap-6">
            {CARDS.map((c) => (
              <Link key={c.title} to={c.to} className={cardCls}>
                <CardHeading>{c.title}</CardHeading>
                <p className="mt-3 text-[15px] leading-relaxed text-[#989898]">{c.body}</p>
              </Link>
            ))}
          </div>
        </div>

        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-white underline-offset-4 hover:text-[#ffa62a] hover:underline"
        >
          See all 9 services <ArrowUpRight className="size-4" />
        </Link>
      </Container>
    </section>
  );
}
