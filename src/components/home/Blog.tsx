import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Container, Eyebrow, SectionTitle } from "../site/ui";

const POSTS = [
  {
    title: "Minimizing Facebook Ad Fraud for Solar Ads",
    slug: "minimizing-facebook-ad-fraud-for-solar-ads",
    image: "https://cdn.prod.website-files.com/663f961a262cb09078153625/67c918b786e468ffe964856e_facebook.webp",
  },
  {
    title: "Why does Content Matter for SEO? | Google's Ranking Algorithm",
    slug: "on-site-content",
    image: "https://cdn.prod.website-files.com/663f961a262cb09078153625/671581488732075457d93f8e_13.webp",
  },
  {
    title: "An Overview on Technical SEO | Google's Ranking Algorithm",
    slug: "technical-seo",
    image: "https://cdn.prod.website-files.com/663f961a262cb09078153625/67158130e716bcdd2f18b4b2_11.webp",
  },
];

export default function Blog() {
  return (
    <section className="border-t border-[#222] py-16 lg:py-24">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>Blog</Eyebrow>
            <SectionTitle className="mt-3">News & Insights</SectionTitle>
          </div>
          <Link
            to="/blogs"
            className="hidden shrink-0 items-center gap-2 text-[15px] font-medium uppercase text-white hover:text-[#ffa62a] sm:inline-flex"
          >
            View all blogs <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Swipeable row on phones, three-column grid from tablets up */}
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:mt-14">
          {POSTS.map((p) => (
            <Link key={p.slug} to={`/blog-posts/${p.slug}`} className="group w-[78%] shrink-0 snap-start sm:w-auto">
              <div className="aspect-[16/9] overflow-hidden rounded-[6px] border border-transparent transition-colors group-hover:border-[#ffa62a]">
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-[17px] font-medium leading-snug text-white transition-colors group-hover:text-[#ffa62a] lg:text-[20px]">
                {p.title}
              </h3>
            </Link>
          ))}
        </div>

        <Link
          to="/blogs"
          className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium uppercase text-white hover:text-[#ffa62a] sm:hidden"
        >
          View all blogs <ArrowRight className="size-4" />
        </Link>
      </Container>
    </section>
  );
}
