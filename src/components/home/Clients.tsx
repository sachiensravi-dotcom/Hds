import { Container, Eyebrow } from "../site/ui";

const CLIENTS = [
  { name: "Whitewright Chamber of Commerce", href: "https://www.whitewright.org/", src: "/logo_whitewright.png", cls: "h-[64px] lg:h-[96px]" },
  { name: "Texas Sun Roofing & Solar", href: "https://www.texas-sun.com/", src: "/logo_texas_sun.png", cls: "h-[56px] lg:h-[88px] brightness-0 invert" },
  { name: "Country Charm Coffee", href: "https://www.countrycharmcoffee.com/", src: "/logo_coffee.png", cls: "h-[56px] lg:h-[88px]" },
  { name: "RE/MAX", href: "https://bruce-norwoods-website.webflow.io/", src: "/logo_remax.png", cls: "h-[56px] lg:h-[88px]" },
  {
    name: "4th & Main Barber",
    href: "https://4thandmainbarber.com/",
    src: "/logo_barber.png",
    cls: "h-[32px] lg:h-[52px] invert grayscale contrast-[1.8] brightness-[1.8]",
    blend: true,
  },
];

export default function Clients() {
  return (
    <section className="border-y border-[#222] py-12 lg:py-16">
      <Container className="flex flex-col items-center">
        <Eyebrow className="text-center">Trusted by local businesses</Eyebrow>
        <ul className="mt-8 grid w-full grid-cols-2 items-center justify-items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:mt-10 lg:flex lg:justify-between lg:gap-10">
          {CLIENTS.map((c, i) => (
            <li key={c.name} className={i === CLIENTS.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
              <a href={c.href} target="_blank" rel="noreferrer" className={`block transition ${"blend" in c ? "mix-blend-screen" : "opacity-85 hover:opacity-100"}`}>
                <img src={c.src} alt={c.name} loading="lazy" className={`w-auto object-contain ${c.cls}`} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
