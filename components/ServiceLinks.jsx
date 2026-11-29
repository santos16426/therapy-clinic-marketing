import Link from "next/link";
import { LANDINGS } from "@/lib/landings";

/** Plain internal links to every SEO landing (crawl paths + visitor navigation). */
export default function ServiceLinks({ exclude }) {
  const links = LANDINGS.filter((l) => l.path !== exclude);
  return (
    <nav className="service-links" aria-label="Services in Angeles City, Pampanga">
      <ul>
        {links.map((l) => (
          <li key={l.path}>
            <Link href={l.path}>{l.h1}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
