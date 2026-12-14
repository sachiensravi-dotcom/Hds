import { useNavigate } from "react-router";
import Testimonials from "../components/site/Testimonials";
import PageShell, { PageHeader } from "../components/site/PageShell";
import { Container } from "../components/site/ui";
import TiltCard from "../imports/TiltCard";

const lx = [
  {
    title: "Country Charm Coffee",
    category: "Successful Local Business",
    metric: "+140% Search Traffic",
    desc: "How a local roastery and coffee shop restructured their website structure, resulting in a massive boost in local organic visibility and online bag purchases.",
    color: "#ffa62a",
    url: "/case-studies/ccc"
  },
  {
    title: "4th Main Barber & Co.",
    category: "Local Service",
    metric: "40% Booking Friction Reduction",
    desc: "A custom booking integration built around barber booking systems, giving them a seamless mobile schedule reservation interface that customers love.",
    color: "#fff",
    url: "/case-studies/jay-barber-studio"
  },
  {
    title: "Texas Sun Roofing & Solar",
    category: "Local Service & Solar",
    metric: "52% Conversion Increase",
    desc: "Redesigning a boutique roofing and solar installer website in North Texas, optimizing booking conversion rates and clarifying service options.",
    color: "#ffa62a",
    url: "https://www.texas-sun.com/"
  }
];

export default function CaseStudiesPage() {
  const navigate = useNavigate();


  return (
    <PageShell cta={{ title: "Ready to build your success story?", highlightWord: "success story" }}>
      <PageHeader eyebrow="Client success stories" title="Real Results. Organic Stable Growth." />

      <Testimonials withLinks />

      {/* Grid listing section */}
      <Container className="flex flex-col items-start py-16 lg:py-20">
        <p className="font-geist-mono font-normal text-[#989898] text-[13px] lg:text-[16px] uppercase tracking-widest mb-[16px]">
          Client Success Stories
        </p>
        <h2 className="font-['Inter_Tight',sans-serif] text-[28px] lg:text-[36px] leading-tight font-normal mb-8 lg:mb-12">
          Featured projects
        </h2>

        {/* 3 cards side-by-side */}
        <div className="grid gap-4 md:grid-cols-3 md:gap-6 w-full items-stretch">
          {lx.map((o) => (
            <TiltCard 
              key={o.title}
              onClick={() => {
                if (o.url.startsWith("/")) {
                  navigate(o.url);
                } else {
                  window.open(o.url, "_blank");
                }
              }}
              className="case-study-card border border-[#3b3b3b] p-6 lg:p-8 rounded-[6px] bg-[rgba(255,255,255,0.02)] flex flex-col items-center text-center hover:border-[#ffa62a] cursor-pointer transition-all duration-300 group glow-card-gold"
            >
              <div className="flex flex-col items-center justify-center gap-[4px] mb-[24px] w-full min-h-[44px]">
                <span className="font-['Inter_Tight',sans-serif] text-[14px] text-[#989898] uppercase">
                  {o.category}
                </span>
                <span 
                  style={{ color: o.color }} 
                  className="font-['Inter_Tight',sans-serif] text-[14px] uppercase font-bold tracking-wide"
                >
                  {o.metric}
                </span>
              </div>
              <h3 className="font-['Inter_Tight',sans-serif] text-[22px] lg:text-[28px] font-semibold mb-[16px] text-center group-hover:text-[#ffa62a] transition-colors duration-300">
                {o.title}
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-[#989898] text-[16px] leading-relaxed flex-grow text-center">
                {o.desc}
              </p>
              <div className="border-t border-[#3b3b3b] pt-[24px] mt-[32px] w-full flex items-center justify-center gap-[8px]">
                <span className="font-['Inter_Tight',sans-serif] text-[16px] text-white group-hover:text-[#ffa62a] transition-colors duration-300 font-medium">
                  Read full case study
                </span>
                <span className="text-[18px] text-[#989898] group-hover:text-[#ffa62a] group-hover:translate-x-[4px] transition-all duration-300">
                  →
                </span>
              </div>
            </TiltCard>
          ))}
        </div>
      </Container>
    </PageShell>
  );
}
