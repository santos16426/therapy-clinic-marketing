import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Programs from "@/components/Programs";
import Place from "@/components/Place";
import Day from "@/components/Day";
import Difference from "@/components/Difference";
import CTA from "@/components/CTA";
import { CATALOG_REVALIDATE_SEC, getProgramsCatalog } from "@/lib/public-catalog";

/** Refresh public catalog (and signed image URLs) before 1h TTL. */
export const revalidate = CATALOG_REVALIDATE_SEC;

export default async function Home() {
  const { programs, packages } = await getProgramsCatalog();

  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Programs programs={programs} packages={packages} />
        <Place />
        <Day />
        <Difference />
        <CTA />
      </main>
    </SmoothScroll>
  );
}
