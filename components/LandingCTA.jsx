import TrackedLink from "./TrackedLink";
import { phoneDisplay, phoneTel, mapsUrl } from "@/lib/nap";

/** Call + visit + inquire row for SEO landings. */
export default function LandingCTA() {
  return (
    <div className="cta-row">
      <TrackedLink
        href={`tel:${phoneTel}`}
        className="btn"
        events={[
          ["call_click", { location: "seo_landing" }],
          ["cta_click", { cta_id: "cta_call_block" }],
        ]}
      >
        Call {phoneDisplay}
      </TrackedLink>
      <TrackedLink
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="btn btn-ghost"
        events={[["maps_click", { location: "seo_landing" }]]}
      >
        Visit us ↗
      </TrackedLink>
      <TrackedLink
        href="/#contact"
        className="btn btn-ghost"
        events={[["cta_click", { cta_id: "seo_landing_inquire" }]]}
      >
        Inquire
      </TrackedLink>
    </div>
  );
}
