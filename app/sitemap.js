import { website } from "@/lib/nap";
import { ROUTES } from "@/lib/routes";

export default function sitemap() {
  return ROUTES.map(({ path, pageType }) => ({
    url: path === "/" ? website : `${website}${path}`,
    changeFrequency: pageType === "home" ? "weekly" : "monthly",
    priority: pageType === "home" ? 1 : 0.8,
  }));
}
