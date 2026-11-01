import { PROGRAMS } from "./data";

/** Must stay ≤ public signed-URL TTL (1h). Do not bake URLs into static export. */
export const CATALOG_REVALIDATE_SEC = 3600;

const COLORS = ["#F9E0A0", "#F6C3B5", "#C5DCEB", "#DCCBE3", "#CFE3C4", "#F8D3A6"];
const ICONS = ["book", "speech", "move", "rainbow", "friends", "kite"];

function apiOrigin() {
  const raw = process.env.API_ORIGIN || process.env.NEXT_PUBLIC_API_ORIGIN || "";
  return raw.replace(/\/$/, "");
}

async function fetchPublicJson(path) {
  const origin = apiOrigin();
  if (!origin) return null;
  try {
    const res = await fetch(`${origin}/api/v1${path}`, {
      next: { revalidate: CATALOG_REVALIDATE_SEC },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export function mapServicesToPrograms(services) {
  return services.map((s, i) => {
    const minutes = s.defaultDurationMin;
    return {
      id: s.id,
      // Service has no taxonomy yet — soft-map to Therapy (contract §8).
      cat: "Therapy",
      icon: ICONS[i % ICONS.length],
      color: COLORS[i % COLORS.length],
      title: s.name,
      tag: minutes ? `${minutes} min sessions` : "Program",
      age: minutes ? `${minutes} min` : "Inquire",
      goal: s.description || "Ask us how this program fits your child.",
      chips: minutes ? [`${minutes} min`] : [],
      imageUrl: s.hasImage && s.imageUrl ? s.imageUrl : null,
      fromApi: true,
    };
  });
}

export function mapPublicPackages(packages) {
  return packages.map((p, i) => ({
    id: p.id,
    title: p.name,
    goal: p.description || "",
    serviceName: p.serviceName || "",
    sessionCount: p.sessionCount,
    validityDays: p.validityDays,
    color: COLORS[i % COLORS.length],
    imageUrl: p.hasImage && p.imageUrl ? p.imageUrl : null,
  }));
}

/**
 * Prefer live public services; fall back to static PROGRAMS on empty/error/missing origin.
 * Packages are optional — empty array when unavailable.
 */
export async function getProgramsCatalog() {
  const services = await fetchPublicJson("/public/services");
  if (!services || services.length === 0) {
    return { programs: PROGRAMS, packages: [], source: "static" };
  }

  const rawPackages = await fetchPublicJson("/public/packages");
  const packages =
    rawPackages && rawPackages.length > 0 ? mapPublicPackages(rawPackages) : [];

  return {
    programs: mapServicesToPrograms(services),
    packages,
    source: "api",
  };
}
