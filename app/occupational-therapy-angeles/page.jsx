import SeoLanding from "@/components/SeoLanding";
import { getLanding } from "@/lib/landings";
import { buildMetadata } from "@/lib/seo";

const PATH = "/occupational-therapy-angeles";
const landing = getLanding(PATH);

export const metadata = buildMetadata({
  path: PATH,
  title: landing.metaTitle,
  description: landing.metaDescription,
});

export default function Page() {
  return <SeoLanding path={PATH} />;
}
