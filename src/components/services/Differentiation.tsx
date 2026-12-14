import {
  Gauge,
  HandHeart,
  LayoutTemplate,
  Paintbrush,
  Scaling,
  Sprout,
  UserRound,
  Waves,
  type LucideIcon,
} from "lucide-react";
import imgGraphic from "../../imports/Section-8/25f08294451fb97a7e6b5226f35541033c6908de.png";
import { Container, Eyebrow, SectionTitle } from "../site/ui";

type Item = { icon: LucideIcon; title: string; body: string };

const DIFFERENT: Item[] = [
  { icon: UserRound, title: "Built By Humans. For Humans.", body: "We don’t use templates or AI. Every site is crafted by our team with real thought and care." },
  { icon: Sprout, title: "A Focus on Organic, Sustainable Growth", body: "We design for long-term success, helping your business grow steadily over time." },
  { icon: Paintbrush, title: "Your Business, Your Brand, Your Way", body: "Your website reflects your unique business and brand, designed to feel authentic." },
  { icon: HandHeart, title: "Designed for Real People", body: "We create seamless, user-friendly experiences, whether on mobile or desktop." },
];

const MATTERS: Item[] = [
  { icon: LayoutTemplate, title: "Custom Designs for Your Brand", body: "Each website is uniquely designed to reflect your business identity and connect with your audience." },
  { icon: Waves, title: "Seamless User Experience", body: "We prioritize intuitive navigation and responsive design, ensuring your website is easy to use on any device." },
  { icon: Gauge, title: "Optimized for Speed and Performance", body: "Fast-loading websites that enhance user experience and improve search engine rankings." },
  { icon: Scaling, title: "Built for Scalability", body: "Websites that grow with your business, easily adaptable to future needs and new opportunities." },
];

function Cards({ items }: { items: Item[] }) {
  return (
    <div className="mt-10 grid gap-px overflow-hidden rounded-[8px] border border-[#3b3b3b] bg-[#3b3b3b] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, body }) => (
        <div key={title} className="group flex flex-col gap-4 bg-[#141414] p-6 transition-colors hover:bg-[#191919] lg:min-h-[260px] lg:p-7">
          <Icon className="size-8 text-[#989898] transition-colors group-hover:text-[#ffa62a]" strokeWidth={1.5} />
          <div className="mt-auto">
            <h3 className="text-[20px] leading-snug text-white lg:text-[22px]">{title}</h3>
            <p className="mt-2 text-[15px] leading-[1.5] text-[#989898]">{body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Differentiation() {
  return (
    <section className="border-t border-[#222] py-16 lg:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Eyebrow>What makes us different</Eyebrow>
            <SectionTitle className="mt-3 max-w-[572px]">Custom systems. For organic stable growth</SectionTitle>
            <p className="mt-5 max-w-[572px] text-[16px] leading-[1.6] text-[#989898]">
              We get it. Your business isn't like everyone else's, so why should your scaling systems be? We make sure
              your growth channels stand out and work for you in a meaningful and stable way. So you have a great
              foundation to keep moving upward.
            </p>
          </div>
          <img src={imgGraphic} alt="" loading="lazy" className="w-full rounded-[8px] object-cover" />
        </div>
        <Cards items={DIFFERENT} />

        <div className="mt-16 lg:mt-24">
          <Eyebrow>Why your growth engine matters</Eyebrow>
          <SectionTitle className="mt-3 max-w-[640px]">The Foundation for Your Business Growth</SectionTitle>
          <p className="mt-5 max-w-[640px] text-[16px] leading-[1.6] text-[#989898]">
            Your digital presence is the first impression customers have of your business. It's not just about
            aesthetics - it's about building trust, automating pipelines, and driving growth. We create custom solutions
            that provide a solid foundation to thrive.
          </p>
        </div>
        <Cards items={MATTERS} />
      </Container>
    </section>
  );
}
