import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageShell, { PageHeader } from "../components/site/PageShell";
import { Container } from "../components/site/ui";
import CalBooking from "../components/booking/CalBooking";
import FAQSection from "../imports/Section-15/index";

const DETAILS = [
  { icon: Clock, label: "Meeting hours", value: "Mon – Fri, 11 AM – 5 PM Central" },
  { icon: Phone, label: "Phone", value: "(972) 439-7854", href: "tel:9724397854" },
  { icon: Mail, label: "Email", value: "info@gohds.co", href: "mailto:info@gohds.co" },
  { icon: MapPin, label: "HQ", value: "1924 Desoto Dr, McKinney, TX 75072" },
];

/** /contact: book a meeting directly on the calendar. */
export default function ContactPage() {
  return (
    <PageShell cta={false}>
      <PageHeader
        eyebrow="Book a meeting"
        title="Pick a time that works for you"
        description="Choose a slot on the calendar below for a free consultation about your website and growth plans. Times update automatically as they're booked."
      />

      <section id="book" className="scroll-mt-20 pb-16 lg:pb-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_300px] lg:gap-10">
          <CalBooking />

          <aside className="flex flex-col gap-3 sm:grid sm:grid-cols-2 lg:flex">
            {DETAILS.map(({ icon: Icon, label, value, href }) => {
              const body = (
                <>
                  <Icon className="mt-0.5 size-5 shrink-0 text-[#ffa62a]" />
                  <span>
                    <span className="block font-geist-mono text-[12px] uppercase tracking-widest text-[#989898]">{label}</span>
                    <span className="mt-1 block text-[16px] text-white">{value}</span>
                  </span>
                </>
              );
              const cls = "flex gap-3 rounded-[8px] border border-[#2b2b2b] bg-white/[0.02] p-5";
              return href ? (
                <a key={label} href={href} className={`${cls} transition-colors hover:border-[#ffa62a]`}>
                  {body}
                </a>
              ) : (
                <div key={label} className={cls}>
                  {body}
                </div>
              );
            })}
          </aside>
        </Container>
      </section>

      <FAQSection />
    </PageShell>
  );
}
