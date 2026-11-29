/**
 * Analytics layer — env-gated Microsoft Clarity + optional GA4.
 *
 * Event dictionary: `.team/contracts/seo-geo-analytics.md` §6.3. No PII: params are enums, paths,
 * or ids/titles from the static program catalog. Never pass typed user text.
 *
 *   page_view              page_path, page_type, seo_intent
 *   cta_click              cta_id (hero_programs | nav_visit | program_inquire | cta_call_block | seo_landing_inquire)
 *   call_click             location (nav | cta_phone | cta_chat | seo_landing)
 *   maps_click             location (cta_visit | seo_landing)
 *   program_filter         filter (All | Therapy | School | Social)
 *   program_card_flip      program_id, program_title
 *   program_inquire_click  program_id, program_title
 *   scroll_depth_section   section_id (top | services | about | day | difference | contact)
 *   ask_sunshine_toggle    open (boolean)
 *   nav_click              target_hash | href
 * `page_path` is added automatically when missing.
 */
const CLARITY_RAW = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "";
const GA_RAW = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";

/** Validate shape so env values can never inject script content. */
export const CLARITY_ID = /^[a-z0-9]{6,20}$/i.test(CLARITY_RAW) ? CLARITY_RAW : "";
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(GA_RAW) ? GA_RAW : "";
export const ANALYTICS_ENABLED = Boolean(CLARITY_ID || GA_ID);

let initialized = false;

/** Define queue stubs so events fired before the vendor scripts load are not lost. */
export function initAnalytics() {
  if (initialized || typeof window === "undefined" || !ANALYTICS_ENABLED) return;
  initialized = true;
  if (CLARITY_ID) {
    window.clarity =
      window.clarity ||
      function clarityQueue() {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
  }
  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtagQueue() {
        window.dataLayer.push(arguments);
      };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { send_page_view: false });
  }
}

function cleanParams(params) {
  const out = {};
  for (const [k, v] of Object.entries(params || {})) {
    if (typeof v === "string") out[k] = v.slice(0, 100);
    else if (typeof v === "number" || typeof v === "boolean") out[k] = v;
  }
  if (!out.page_path && typeof window !== "undefined") out.page_path = window.location.pathname;
  return out;
}

export function track(event, params) {
  if (typeof window === "undefined" || !ANALYTICS_ENABLED) return;
  initAnalytics();
  const data = cleanParams(params);
  if (CLARITY_ID && window.clarity) {
    window.clarity("event", event);
    for (const [k, v] of Object.entries(data)) {
      // page_view tags describe the session; other events get namespaced tags.
      const key = event === "page_view" ? k : `${event}_${k}`;
      window.clarity("set", key, String(v));
    }
  }
  if (GA_ID && window.gtag) window.gtag("event", event, data);
}
