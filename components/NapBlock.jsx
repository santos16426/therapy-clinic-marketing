import TrackedLink from "./TrackedLink";
import { legalName, addressFull, phoneDisplay, phoneTel, mapsUrl } from "@/lib/nap";

/** Shared name / address / phone block for landings. */
export default function NapBlock({ location = "seo_landing" }) {
  return (
    <div className="visit nap">
      <h3>Visit {legalName}</h3>
      <p>
        <b>{legalName}</b>
        <br />
        <span>{addressFull}</span>
        <br />
        <TrackedLink
          href={`tel:${phoneTel}`}
          className="nap-phone"
          events={[["call_click", { location }]]}
        >
          {phoneDisplay}
        </TrackedLink>
      </p>
      <TrackedLink
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="btn btn-sm"
        events={[["maps_click", { location }]]}
      >
        Open in Google Maps ↗
      </TrackedLink>
    </div>
  );
}
