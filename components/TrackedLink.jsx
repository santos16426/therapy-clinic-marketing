"use client";
import Link from "next/link";
import { track } from "@/lib/analytics";

/**
 * Anchor that fires analytics events on click. `events` is a serialisable list of
 * `[eventName, params]` pairs so Server Components can render it.
 * Internal paths use next/link; tel:, mailto: and external URLs use a plain anchor.
 */
export default function TrackedLink({ href, events = [], onClick, children, ...rest }) {
  const handle = (e) => {
    events.forEach(([name, params]) => track(name, params));
    if (onClick) onClick(e);
  };
  const isInternal = href.startsWith("/") && !href.startsWith("//");
  if (isInternal) {
    return (
      <Link href={href} onClick={handle} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
