import PageShell from "../components/site/PageShell";
import WorksList from "../components/works/WorksList";
import Testimonials from "../components/site/Testimonials";

export default function WorksPage() {
  return (
    <PageShell cta={{ title: "Ready to build your growth engine?", highlightWord: "growth engine" }}>
      <WorksList />
      <Testimonials withLinks />
    </PageShell>
  );
}
