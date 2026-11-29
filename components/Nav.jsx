"use client";
import { motion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import TrackedLink from "./TrackedLink";
import { phoneDisplay, phoneTel } from "@/lib/nap";

/** `home` = in-page hash links; otherwise links point back to the home page sections. */
export default function Nav({ home = true }) {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const base = home ? "" : "/";
  const navClick = (hash) => [["nav_click", { target_hash: hash }]];
  return (
    <motion.header className="nav" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ type: "spring", delay: 0.3 }}>
      <TrackedLink href={home ? "#top" : "/"} className="logo" events={navClick(home ? "#top" : "/")}>
        <Image src="/logo.svg" alt="Sunshine" width={30} height={30} /> Sunshine
      </TrackedLink>
      <nav>
        <TrackedLink href={`${base}#services`} events={navClick("#services")}>Programs</TrackedLink>
        <TrackedLink href={`${base}#about`} events={navClick("#about")}>Our hub</TrackedLink>
        <TrackedLink href={`${base}#contact`} events={[...navClick("#contact"), ["cta_click", { cta_id: "nav_visit" }]]}>Visit</TrackedLink>
        <TrackedLink href={`tel:${phoneTel}`} className="btn btn-sm" events={[["call_click", { location: "nav" }]]}>Call {phoneDisplay}</TrackedLink>
      </nav>
      <motion.i className="progress" style={{ scaleX: w }} />
    </motion.header>
  );
}
