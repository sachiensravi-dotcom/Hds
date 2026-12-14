import { Link } from "react-router";
import { Container } from "./ui";
import { Wordmark } from "./SiteNav";

const COLUMNS = [
  {
    heading: "Navigation",
    links: [
      { label: "Home", to: "/" },
      { label: "Portfolio", to: "/works" },
      { label: "Services", to: "/services" },
      { label: "Blog", to: "/blogs" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Custom website", to: "/services/website" },
      { label: "SMM & Ads", to: "/services/smm" },
      { label: "Web application", to: "/services/website" },
      { label: "SEO & AEO", to: "/services/seo" },
    ],
  },
  {
    heading: "CRM Suite",
    links: [
      { label: "GHL CRM Setup", to: "/services/crm-automation" },
      { label: "SMS & Email", to: "/services/email-nurturing" },
      { label: "Calendar Booking", to: "/services/crm-automation" },
      { label: "Review Automation", to: "/services/reputation-management" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-[#2b2b2b]">
      <Container>
        {/* Contact strip */}
        <div className="flex flex-col gap-2 border-b border-[#2b2b2b] py-6 text-[15px] text-[#989898] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-col gap-1 sm:flex-row sm:gap-0">
            <span>
              Sachien R:{" "}
              <a href="tel:9724397854" className="text-white hover:text-[#ffa62a]">
                (972) 439-7854
              </a>
            </span>
            <span className="hidden px-4 text-[#3b3b3b] sm:inline">|</span>
            <span>1924 Desoto Dr, McKinney, TX 75072</span>
          </p>
          <a href="mailto:info@gohds.co" className="text-white hover:text-[#ffa62a]">
            info@gohds.co
          </a>
        </div>

        <div className="grid gap-10 py-12 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div>
            <Wordmark className="h-[20px] w-auto" />
            <p className="mt-4 font-geist-mono text-[13px] uppercase tracking-wider text-white">
              More than websites. Your engine for growth.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:gap-x-20">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="font-geist-mono text-[12px] font-semibold uppercase tracking-wider text-[#989898]">
                  {col.heading}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-[17px] font-medium text-[#b3b3b3] transition-colors hover:text-white lg:text-[20px]">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#2b2b2b] py-6 text-[14px] text-[#989898] sm:flex-row sm:items-center sm:gap-6">
          <span>© 2024–2026 Hyperion Digital Solutions. All rights reserved.</span>
          <span className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </span>
        </div>
      </Container>

      {/* Oversized wordmark, scaled to the screen width */}
      <p
        aria-hidden
        className="select-none text-center px-2 text-[20vw] font-bold leading-[0.78] tracking-[-0.04em] text-white lg:text-[18vw]"
      >
        HYPERI<span className="text-gold-gradient">O</span>N
      </p>
    </footer>
  );
}
