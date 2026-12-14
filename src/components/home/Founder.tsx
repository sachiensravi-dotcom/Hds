import imgFounder from "../../imports/Section-6/founder_portrait.jpg";
import { Container, Eyebrow, SectionTitle } from "../site/ui";

export default function Founder() {
  return (
    <section className="relative overflow-hidden border-t border-[#222] py-16 lg:py-24">
      <div aria-hidden className="bg-halo-gold pointer-events-none absolute left-[5%] top-1/3 h-[420px] w-[460px] opacity-25 mix-blend-screen" />

      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Built on quality</Eyebrow>
            <SectionTitle className="mt-3">
              Built by a young founder who cares deeply about{" "}
              <span className="text-gold-gradient font-bold">quality</span>
            </SectionTitle>
          </div>
          <div className="space-y-4 text-[16px] leading-[1.6] text-[#d6d6d6]">
            <p>
              Hyperion Agency was built by a young entrepreneur with a clear belief: businesses should not have to
              settle for bland, mass-produced websites that fail to represent them properly.
            </p>
            <p>
              We bring a modern perspective, strong creative standards, and a hands-on approach to every project. That
              means sharper execution, more attention to detail, and a genuine investment in helping our clients look
              more established online.
            </p>
          </div>
        </div>

        <div className="glow-card-gold mx-auto mt-10 flex max-w-[720px] flex-col gap-6 rounded-[8px] border border-[#3b3b3b] bg-[#141414]/60 p-5 backdrop-blur-sm sm:flex-row sm:p-6 lg:mt-16">
          <img
            src={imgFounder}
            alt="Sachien R, founder of Hyperion"
            loading="lazy"
            className="aspect-square w-full rounded-[6px] object-cover object-[50%_20%] sm:aspect-[4/5] sm:w-[220px] sm:shrink-0"
          />
          <div>
            <p className="text-[28px] leading-tight text-white lg:text-[32px]">Sachien R</p>
            <p className="mt-1 text-[15px] font-semibold text-[#989898]">Founder</p>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#e0e0e0] lg:text-[16px]">
              Sachien R, the founder of Hyperion Agency, is a visionary entrepreneur committed to creating distinctive
              and dynamic online identities for businesses. With a strong emphasis on creativity and contemporary
              design, he helps his clients stand out in the competitive digital arena, working closely with them to
              present a more polished and professional look.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
