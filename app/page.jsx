import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Programs from "@/components/Programs";
import Place from "@/components/Place";
import Day from "@/components/Day";
import Difference from "@/components/Difference";
import CTA from "@/components/CTA";
import ScrollSections from "@/components/analytics/ScrollSections";
import ServiceLinks from "@/components/ServiceLinks";
import { buildMetadata, HOME_TITLE, HOME_DESCRIPTION } from "@/lib/seo";
import { CATALOG_REVALIDATE_SEC, getProgramsCatalog } from "@/lib/public-catalog";

/** Refresh public catalog (and signed image URLs) before 1h TTL. */
export const revalidate = CATALOG_REVALIDATE_SEC;

export const metadata = buildMetadata({ path: "/", title: HOME_TITLE, description: HOME_DESCRIPTION });

export default async function Home() {
  const { programs } = await getProgramsCatalog();

  return (
    <SmoothScroll>
      <Nav />
      <ScrollSections />
      <main>
        <Hero />
        <Marquee />
        <Programs programs={programs} />
        <Place />
        <Day />
        <Difference />
        <CTA />
      </main>
      <footer className="landing-footer home-links">
        <ServiceLinks />
      </footer>
    </SmoothScroll>
  );
}
