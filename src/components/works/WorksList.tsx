import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import imgWhitewright from "../../imports/HeroSection-2/whitewright_laptop.png";
import imgTexasSun from "../../imports/HeroSection-2/texas_sun_laptop.png";
import imgCoffee from "../../imports/HeroSection-2/coffee_laptop.png";
import imgBruceNorwood from "../../imports/HeroSection-2/bruce_norwood_laptop.png";
import imgBarber from "../../imports/HeroSection-2/barber_laptop.png";
import { Container, Eyebrow } from "../site/ui";

const PROJECTS = [
  { name: "Whitewright", desc: "Chamber of Commerce & Area Guide", year: "2025", url: "https://www.whitewright.org/", image: imgWhitewright },
  { name: "Texas Sun", desc: "Premium Roofing & Solar Installation", year: "2025", url: "https://www.texas-sun.com/", image: imgTexasSun },
  { name: "Country Charm Coffee", desc: "Local Coffee Roastery & Cafe Website", year: "2024", url: "https://www.countrycharmcoffee.com/", image: imgCoffee },
  { name: "Bruce Norwood", desc: "Commercial Real Estate Platform", year: "2024 - 2025", url: "https://bruce-norwoods-website.webflow.io/", image: imgBruceNorwood },
  { name: "4th Main Barber & Co.", desc: "Premium Barber Shop & Booking System", year: "2024", url: "https://4thandmainbarber.com/", image: imgBarber },
];

export default function WorksList() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden">
      {/* Desktop: crossfading screenshot behind the list */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        {PROJECTS.map((p, i) => (
          <img
            key={p.name}
            src={p.image}
            alt=""
            className={`absolute inset-0 size-full object-cover transition-all duration-700 ${i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-[rgba(15,15,15,0.7)] backdrop-blur-[2px]" />
      </div>

      <Container className="relative py-14 sm:py-20 lg:py-28">
        <Eyebrow>Built for growth</Eyebrow>
        <h1 className="mt-3 text-[40px] leading-tight text-white sm:text-[48px] lg:text-[56px]">Our works</h1>

        {/* Phones and tablets: cards with the screenshot */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:hidden">
          {PROJECTS.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-[8px] border border-[#2b2b2b] bg-[#191919]">
              <img src={p.image} alt={`${p.name} website`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-geist-mono text-[16px] font-semibold uppercase text-white">{p.name}</p>
                  <p className="mt-1 text-[14px] text-[#989898]">{p.desc}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-[13px] text-[#989898]">
                  {p.year}
                  <ArrowUpRight className="size-4 text-[#ffa62a]" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Desktop: hover list */}
        <ul className="mt-10 hidden flex-col lg:flex">
          {PROJECTS.map((p, i) => {
            const isActive = i === active;
            return (
              <li key={p.name}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`flex items-center gap-16 border-b border-white/15 px-6 py-5 transition-all duration-300 ${
                    isActive ? "rounded-[4px] bg-white text-[#141414]" : "text-white"
                  }`}
                >
                  <span className="w-[320px] font-geist-mono text-[20px] font-semibold uppercase">{p.name}</span>
                  <span className={`flex-1 text-[16px] uppercase ${isActive ? "text-[#141414]" : "text-[#989898]"}`}>{p.desc}</span>
                  {isActive && <span className="whitespace-nowrap text-[16px] font-bold uppercase">Visit website →</span>}
                  <span className={`whitespace-nowrap text-[16px] uppercase ${isActive ? "text-[#525252]" : "text-[#989898]"}`}>{p.year}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
