import PageShell, { PageHeader } from "../components/site/PageShell";
import BentoGridSection from "../imports/Section-3/index";
import Differentiation from "../components/services/Differentiation";
import ProcessSection from "../imports/Section-10/index";
import FormulaSection from "../imports/Section-11/index";
import TechStackSection from "../imports/Section-12/index";

export default function ServicesPage() {
  return (
    <PageShell cta={{ title: "Ready to build your growth engine?", highlightWord: "growth engine" }}>
      <PageHeader
        eyebrow="Full-suite growth systems & automations"
        title="Scale your traffic, conversion, & sales pipeline"
        description="We combine custom high-performance web development, search engine rankings (SEO/AEO), paid social campaign optimization (SMM), and GoHighLevel CRM workflow automation into a single customer-acquisition engine."
        ctaText="Book a meeting"
      />
      <BentoGridSection showAll={true} />
      <Differentiation />
      <ProcessSection />
      <FormulaSection />
      <TechStackSection />
    </PageShell>
  );
}
