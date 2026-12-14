import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import imgKevin from "../../imports/Section-14/fe3273560c41cea13faaa5f45d423a2c6b6dd56c.png";
import { Container, Eyebrow } from "./ui";

const TESTIMONIALS = [
  {
    quote:
      "Hyperion helped me to have a fully functional website that being the base of my advertisement campaign. We had real growth in visitors since and it’s been steadily growing.",
    author: "Kevin Daugherty",
    role: "Owner, Country Charm Coffee",
    label: "Country Charm Coffee",
    image: imgKevin,
    link: "/case-studies/ccc",
  },
  {
    quote:
      "Hyperion completely streamlined our booking system. We saw booking friction drop by 40% and our direct appointments tripled within the first three months of launching the new schedule interface.",
    author: "Jay Barber",
    role: "Owner, 4th Main Barber & Co.",
    label: "4th Main Barber & Co.",
    image: "/barber_owner_portrait.jpg",
    link: "/case-studies/jay-barber-studio",
  },
];

export default function Testimonials({ withLinks = false }: { withLinks?: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="border-t border-[#222] py-16 lg:py-24">
      <Container>
        <Eyebrow>What clients say</Eyebrow>

        <div className="mt-8 grid gap-8 lg:grid-cols-[200px_1fr_260px] lg:gap-12">
          {/* Portrait */}
          <div className="relative size-[88px] overflow-hidden rounded-[8px] border border-[#3b3b3b] lg:size-[200px]">
            {TESTIMONIALS.map((t, i) => (
              <img
                key={t.author}
                src={t.image}
                alt={i === active ? t.author : ""}
                className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>

          {/* Quotes are stacked in one grid cell so the height never jumps */}
          <div className="grid">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.author}
                aria-hidden={i !== active}
                className={`[grid-area:1/1] transition-all duration-500 ${i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
              >
                <blockquote className="text-[20px] leading-[1.5] text-white sm:text-[22px] lg:text-[26px]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-[17px] font-semibold text-white">{t.author}</p>
                  <p className="mt-1 text-[13px] uppercase tracking-wide text-[#989898]">{t.role}</p>
                  {withLinks && (
                    <Link
                      to={t.link}
                      tabIndex={i === active ? 0 : -1}
                      className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#ffa62a] hover:text-white"
                    >
                      Read case study <ArrowRight className="size-4" />
                    </Link>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Selector */}
          <div className="flex gap-3 lg:flex-col lg:gap-0 lg:border-l lg:border-[#3b3b3b] lg:pl-10" role="tablist" aria-label="Testimonials">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.author}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                className={`flex-1 border-t-2 pt-3 text-left font-geist-mono text-[12px] uppercase leading-snug tracking-wide transition-colors lg:flex-none lg:py-4 lg:text-[13px] ${
                  i === active ? "border-[#ffa62a] text-white" : "border-white/10 text-[#8f8f8f] hover:text-white"
                }`}
              >
                {String(i + 1).padStart(2, "0")}. {t.label}
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
