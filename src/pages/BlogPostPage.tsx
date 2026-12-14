import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import PageShell from "../components/site/PageShell";
import { Container } from "../components/site/ui";
import { blogsDetails, blogsList } from "../data/blogsData";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const post = slug ? blogsDetails[slug] : null;
  const summary = blogsList.find((b) => b.url.includes(slug || ""));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <PageShell cta={false}>
        <div className="text-center px-5 py-[100px]">
          <h1 className="text-[28px] lg:text-[36px] font-semibold mb-4">Blog Post Not Found</h1>
          <button 
            onClick={() => navigate("/blogs")}
            className="px-[24px] py-[12px] bg-[#ffa62a] text-[#141414] font-semibold rounded-[4px] cursor-pointer hover:bg-[#ffe62a] transition-all"
          >
            Back to Blogs
          </button>
        </div>
      </PageShell>
    );
  }

  // Intercept links clicked inside dangerouslySetInnerHTML to run SPA routing instead of hard refresh
  const handleBodyClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest("a");
    if (target) {
      const href = target.getAttribute("href");
      if (href) {
        if (href.startsWith("/")) {
          e.preventDefault();
          navigate(href);
        } else if (href.startsWith("https://www.gohds.co/")) {
          e.preventDefault();
          const route = href.replace("https://www.gohds.co", "");
          navigate(route);
        }
      }
    }
  };

  const decodeHtml = (str: string) => {
    return str
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
  };

  return (
    <PageShell cta={{ title: "Ready to build your growth engine?", highlightWord: "growth engine" }}>

      {/* Blog Article Post Container */}
      <Container className="flex flex-col items-center py-12 lg:py-20">
        <div className="w-full max-w-[850px] flex flex-col items-center text-center mb-8 lg:mb-12">
          {summary && (
            <span className="font-geist-mono text-[#ffa62a] text-[12px] sm:text-[14px] uppercase tracking-widest mb-[16px] border border-[#ffa62a]/30 px-[12px] py-[4px] rounded-[4px]">
              {summary.category}
            </span>
          )}
          <h1 className="font-['Inter_Tight',sans-serif] text-[34px] sm:text-[44px] lg:text-[48px] leading-tight font-normal text-white mb-[24px]">
            {decodeHtml(post.title)}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-[12px] gap-y-1 text-[#989898] font-['Inter_Tight',sans-serif] text-[16px]">
            <span>{post.date}</span>
            <span className="text-[#3b3b3b]">•</span>
            <span>By {post.author}</span>
          </div>
        </div>

        {summary && (
          <div className="w-full max-w-[950px] aspect-[16/9] lg:aspect-auto lg:h-[500px] border border-[#2d2d2d] rounded-[8px] overflow-hidden mb-10 lg:mb-16 bg-black">
            <img 
              src={summary.image} 
              alt={decodeHtml(post.title)} 
              className="w-full h-full object-cover" 
            />
          </div>
        )}

        {/* HTML Content Body */}
        <div 
          onClick={handleBodyClick}
          className="w-full max-w-[800px] blog-content-rich-text prose prose-invert font-['Inter_Tight',sans-serif]"
          dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
        />
      </Container>
    </PageShell>
  );
}
