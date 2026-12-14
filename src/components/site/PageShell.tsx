import { useEffect, type ReactNode } from "react";
import SiteNav from "./SiteNav";
import Footer from "./Footer";
import Cta from "./Cta";
import { Container, Eyebrow, PrimaryButton } from "./ui";

type CtaProps = Parameters<typeof Cta>[0];

/** Responsive page frame shared by every page: nav, content, optional CTA band, footer. */
export default function PageShell({ children, cta }: { children: ReactNode; cta?: CtaProps | false }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-[#141414] font-['Inter_Tight',sans-serif] text-white antialiased">
      <SiteNav />
      <main>{children}</main>
      {cta !== false && <Cta {...(cta ?? {})} />}
      <Footer />
    </div>
  );
}

/** Centered page intro used at the top of inner pages. */
export function PageHeader({
  eyebrow,
  title,
  description,
  ctaText,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  ctaText?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-halo-gold pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 opacity-40" />
      <Container className="relative flex flex-col items-center py-14 text-center sm:py-20 lg:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-[900px] text-[34px] leading-[1.12] tracking-[-0.01em] text-white sm:text-[44px] lg:text-[52px]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-[720px] text-[16px] leading-[1.6] text-[#989898] lg:mt-6 lg:text-[17px]">{description}</p>
        )}
        {ctaText && (
          <PrimaryButton to="/contact" className="mt-8 w-full max-w-[320px] sm:w-auto">
            {ctaText}
          </PrimaryButton>
        )}
      </Container>
    </section>
  );
}
