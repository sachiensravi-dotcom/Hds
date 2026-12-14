import imgWave from "../../imports/Section-13/1b6b44155aaa812c18258d2f5006f7602297f840.png";
import { Container, PrimaryButton } from "./ui";

export default function Cta() {
  return (
    <section className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffa62a]/10 blur-[110px]"
      />
      {/* Waveform art sits at the edges on desktop only, where there is room for it */}
      <img aria-hidden src={imgWave} alt="" className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-[400px] object-cover md:block" />
      <img aria-hidden src={imgWave} alt="" className="pointer-events-none absolute bottom-0 left-0 hidden h-full w-[400px] rotate-180 object-cover md:block" />

      <Container className="relative flex flex-col items-center text-center">
        <h2 className="max-w-[560px] text-[32px] leading-[1.15] text-white sm:text-[40px] lg:text-[44px]">
          Start building your online <span className="text-gold-gradient font-semibold">presence</span>
        </h2>
        <p className="mt-4 max-w-[440px] text-[16px] leading-[1.6] text-[#989898]">
          Tell us about your business and we'll show you what a stronger website could do for it.
        </p>
        <PrimaryButton to="/contact" className="mt-8 w-full max-w-[320px] sm:w-auto">
          Talk with us
        </PrimaryButton>
      </Container>
    </section>
  );
}
