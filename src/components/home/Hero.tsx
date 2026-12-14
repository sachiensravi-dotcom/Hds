import { Link } from "react-router";
import imgKevin from "../../imports/Section-14/fe3273560c41cea13faaa5f45d423a2c6b6dd56c.png";
import { Container, Eyebrow, PrimaryButton } from "../site/ui";

const FEATURES = [
  {
    tag: "01 / Creative",
    title: "Custom Figma Design",
    body: "100% original designs crafted from scratch to align perfectly with your unique brand identity.",
  },
  {
    tag: "02 / SEO",
    title: "Engineered to Grow",
    body: "Built-in technical SEO, structured markup, and performance tuning for maximum ranking power.",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Brand halo arch: tucked into the top-right on phones, framing the right edge on desktop */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[275px] -top-[110px] h-[380px] w-[300px] select-none opacity-30 sm:-right-[260px] sm:top-[-40px] sm:h-[420px] sm:opacity-55 lg:-right-[860px] lg:top-[-20px] xl:-right-[720px] lg:h-[820px] lg:w-[620px] lg:opacity-75"
      >
        <img
          src="/brand_halo_half.png"
          alt=""
          className="absolute right-0 top-1/2 h-full w-auto max-w-none -translate-y-1/2 -rotate-90"
          style={{
            filter:
              "contrast(1.35) saturate(1.2) drop-shadow(0 0 10px rgba(255,166,42,0.85)) drop-shadow(0 0 25px rgba(255,166,42,0.4))",
          }}
        />
      </div>

      <Container className="relative pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-28">
        <div className="max-w-[760px] lg:max-w-[620px] xl:max-w-[760px]">
          <Eyebrow>The organic growth web agency</Eyebrow>

          <h1 className="mt-4 text-[40px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[52px] lg:text-[56px] xl:text-[64px]">
            Custom Websites Built for Businesses Ready to{" "}
            <span className="text-gold-gradient">Grow</span>
          </h1>

          <p className="mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[#b3b3b3] lg:mt-6 lg:text-[18px]">
            We are a dynamic organic growth agency dedicated to building high-performance websites that unlock
            your business's full potential through strategic design.
          </p>

          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
            <PrimaryButton to="/contact" className="w-full sm:w-auto">
              Book a Consultation
            </PrimaryButton>
            <Link to="/case-studies" className="flex items-center gap-3 self-start sm:self-auto">
              <span className="flex -space-x-3">
                <img
                  src="/barber_owner_portrait.jpg"
                  alt=""
                  className="size-9 rounded-full border-2 border-[#141414] object-cover"
                />
                <img src={imgKevin} alt="" className="size-9 rounded-full border-2 border-[#141414] object-cover" />
              </span>
              <span className="text-[14px] font-medium text-[#8c8c8c]">
                Trusted by <span className="font-semibold text-white">10+ local brands</span>
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-12 grid max-w-[760px] gap-4 lg:max-w-[620px] xl:max-w-[760px] sm:grid-cols-2 sm:gap-6 lg:mt-16">
          {FEATURES.map((f) => (
            <div key={f.tag} className="rounded-[12px] border border-white/[0.06] bg-[#191919]/70 p-5 backdrop-blur-sm">
              <span className="font-geist-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffa62a]">
                {f.tag}
              </span>
              <h3 className="mt-3 text-[17px] font-bold text-white">{f.title}</h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#989898]">{f.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
