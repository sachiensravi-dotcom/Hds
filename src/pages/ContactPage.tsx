import { Mail, Phone } from "lucide-react";
import PageShell from "../components/site/PageShell";
import { Container, Eyebrow } from "../components/site/ui";
import ConsultFlow from "../components/booking/ConsultFlow";
import FAQSection from "../imports/Section-15/index";

/** /contact: Book a consult. Visitors pick their problem, see our recommendation, then book a time. */
export default function ContactPage() {
  return (
    <PageShell cta={false}>
      <section id="book" className="relative scroll-mt-20 overflow-hidden">
        <div aria-hidden className="bg-halo-gold pointer-events-none absolute left-1/2 top-0 h-[340px] w-[720px] -translate-x-1/2 opacity-40" />
        <Container className="relative py-10 lg:py-16">
          <div className="mx-auto mb-8 max-w-[700px] text-center lg:mb-10">
            <Eyebrow>Book a consult</Eyebrow>
            <h1 className="mt-3 text-[32px] leading-[1.12] text-white sm:text-[42px] lg:text-[48px]">
              Tell us what's wrong. <span className="text-gold-gradient font-semibold">We'll show you the fix.</span>
            </h1>
          </div>

          <ConsultFlow />

          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-[15px] text-[#cfcfcf] sm:flex-row sm:gap-8">
            <span className="text-[#989898]">Rather talk now?</span>
            <a href="tel:9724397854" className="flex items-center gap-2 hover:text-white">
              <Phone className="size-4 text-[#ffa62a]" /> (972) 439-7854
            </a>
            <a href="mailto:info@gohds.co" className="flex items-center gap-2 hover:text-white">
              <Mail className="size-4 text-[#ffa62a]" /> info@gohds.co
            </a>
          </div>
        </Container>
      </section>

      <FAQSection />
    </PageShell>
  );
}
