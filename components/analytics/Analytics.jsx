"use client";
import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { CLARITY_ID, GA_ID, initAnalytics, track } from "@/lib/analytics";
import { getRoute } from "@/lib/routes";

/** Loads env-gated vendor scripts and fires `page_view` on every App Router navigation. */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const route = getRoute(pathname);
    if (!route) return;
    track("page_view", {
      page_path: route.path,
      page_type: route.pageType,
      seo_intent: route.intent,
    });
  }, [pathname]);

  return (
    <>
      {CLARITY_ID && (
        <Script id="clarity-tag" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(CLARITY_ID)});`}
        </Script>
      )}
      {GA_ID && (
        <Script
          id="ga4-tag"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
