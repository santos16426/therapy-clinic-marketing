/**
 * Indexable route registry (contract §2). Keep in sync with app/ routes and sitemap.
 * Light module — safe to import from client components.
 */
export const ROUTES = [
  { path: "/", intent: "home", pageType: "home" },
  { path: "/speech-therapy-angeles", intent: "speech", pageType: "seo_landing" },
  { path: "/occupational-therapy-angeles", intent: "ot", pageType: "seo_landing" },
  { path: "/sped-angeles", intent: "sped", pageType: "seo_landing" },
  { path: "/playschool-angeles", intent: "playschool", pageType: "seo_landing" },
  { path: "/therapy-clinic-angeles", intent: "therapy_clinic", pageType: "seo_landing" },
  { path: "/therapy-center-pampanga", intent: "therapy_center", pageType: "seo_landing" },
];

export function getRoute(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return ROUTES.find((r) => r.path === clean) || null;
}
