import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import svgPaths from "../../imports/HeroSection/svg-7jy2cgk51z";
import { Container, GlowButton } from "./ui";

export const SERVICES = [
  { label: "Custom Websites", to: "/services/website" },
  { label: "Landing Pages", to: "/services/landing-pages" },
  { label: "SEO & Growth", to: "/services/seo" },
  { label: "Social Media Marketing", to: "/services/smm" },
  { label: "CRM Automation", to: "/services/crm-automation" },
  { label: "Voice AI Agents", to: "/services/voice-ai" },
  { label: "Email Nurturing", to: "/services/email-nurturing" },
  { label: "Reputation Management", to: "/services/reputation-management" },
  { label: "Database Reactivation", to: "/services/database-reactivation" },
];

const LINKS = [
  { label: "Works", to: "/works" },
  { label: "Case studies", to: "/case-studies" },
  { label: "Blogs", to: "/blogs" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 131.175 20"
      fill="none"
      role="img"
      aria-label="Hyperion"
    >
      <path d={svgPaths.pae2b200} fill="white" />
      <path d={svgPaths.p10eca630} fill="white" />
      <path d={svgPaths.p1cd61800} fill="white" />
      <path d={svgPaths.p1e0bf70} fill="white" />
      <path d={svgPaths.p2b1eab00} fill="white" />
      <path d={svgPaths.p1b895480} fill="white" />
      <path d={svgPaths.p3077a180} fill="white" />
      <path d={svgPaths.p1524c500} fill="url(#wordmark-o)" />
      <defs>
        <linearGradient
          id="wordmark-o"
          gradientUnits="userSpaceOnUse"
          x1="102"
          x2="102"
          y1="20"
          y2="0"
        >
          <stop stopColor="#FFE62A" />
          <stop offset="1" stopColor="#FFA62A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // Lock page scroll behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#2b2b2b] bg-[#141414]/80 backdrop-blur-md">
        <Container className="flex h-[60px] items-center justify-between lg:h-[68px]">
          <Link to="/" aria-label="Hyperion home" className="shrink-0">
            <Wordmark className="h-[18px] w-auto lg:h-[20px]" />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-10 lg:flex" aria-label="Main">
            <Link
              to="/works"
              className="text-[16px] text-white transition-colors hover:text-[#ffa62a]"
            >
              Works
            </Link>
            <div className="group relative">
              <Link
                to="/services"
                className="flex items-center gap-1.5 text-[16px] text-white transition-colors hover:text-[#ffa62a]"
              >
                Services
                <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
              </Link>
              <div className="pointer-events-none absolute left-[-40px] top-full w-[250px] pt-3 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                <div className="flex flex-col gap-0.5 rounded-[12px] border border-white/10 bg-[#1a1a1a]/95 p-2 shadow-2xl backdrop-blur-md">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      className="rounded-[6px] px-3 py-2 text-[14px] text-[#989898] transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {LINKS.slice(1).map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[16px] text-white transition-colors hover:text-[#ffa62a]"
              >
                {l.label}
              </Link>
            ))}
            <GlowButton to="/contact">Contact us</GlowButton>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 flex size-11 items-center justify-center rounded-[8px] text-white lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </Container>
      </header>

      {/* Mobile menu panel: outside the header, whose backdrop blur would trap a fixed child */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[60px] z-40 overflow-y-auto border-t border-[#2b2b2b] bg-[#141414] lg:hidden"
        >
          <Container className="flex flex-col pb-10 pt-4">
            <nav className="flex flex-col" aria-label="Mobile">
              <Link
                to="/works"
                className="border-b border-[#232323] py-4 text-[22px] text-white"
              >
                Works
              </Link>
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                className="flex items-center justify-between border-b border-[#232323] py-4 text-left text-[22px] text-white"
              >
                Services
                <ChevronDown
                  className={`size-5 text-[#989898] transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {servicesOpen && (
                <div className="flex flex-col border-b border-[#232323] py-2">
                  <Link
                    to="/services"
                    className="py-2.5 pl-1 text-[16px] text-[#ffa62a]"
                  >
                    All services
                  </Link>
                  {SERVICES.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      className="py-2.5 pl-1 text-[16px] text-[#b3b3b3]"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
              {LINKS.slice(1).map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="border-b border-[#232323] py-4 text-[22px] text-white"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <Link
              to="/contact"
              className="mt-8 flex items-center justify-center rounded-[8px] bg-[#ffa62a] py-4 text-[17px] font-bold text-[#2a1a04]"
            >
              Book a Consultation
            </Link>
            <a
              href="tel:9724397854"
              className="mt-6 text-center text-[15px] text-[#989898]"
            >
              Or call (972) 439-7854
            </a>
          </Container>
        </div>
      )}
    </>
  );
}
