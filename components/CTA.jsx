"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Magnetic } from "./Magnetic";
import TrackedLink from "./TrackedLink";
import { track } from "@/lib/analytics";
import { legalName, addressFull, phoneDisplay, phoneTel, mapsUrl } from "@/lib/nap";

export default function CTA() {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    track("ask_sunshine_toggle", { open: !open });
    setOpen(!open);
  };
  return (
    <>
      <section id="contact" className="cta">
        <span className="hand note">come say hi</span>
        <motion.h2 initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>Ready to play <em>&amp;</em> learn?</motion.h2>
        <p>Give us a call and we'll set up a visit. Bring your little one, we'll bring the snacks.</p>
        <Magnetic strength={0.4}>
          <TrackedLink
            href={`tel:${phoneTel}`}
            className="phone"
            events={[["call_click", { location: "cta_phone" }], ["cta_click", { cta_id: "cta_call_block" }]]}
          >
            {phoneDisplay}
          </TrackedLink>
        </Magnetic>
        <div className="visit">
          <h3>Visit our hub</h3>
          <p><b>{legalName}</b><br />{addressFull}</p>
          <TrackedLink href={mapsUrl} target="_blank" rel="noreferrer" className="btn btn-sm" events={[["maps_click", { location: "cta_visit" }]]}>Open in Google Maps ↗</TrackedLink>
        </div>
        <footer>© 2026 {legalName}</footer>
      </section>
      <div className="help">
        <AnimatePresence>
          {open && (
            <motion.div className="bubble-msg" initial={{ opacity: 0, y: 20, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}>
              Hi there! Questions about a program?{" "}
              <TrackedLink href={`tel:${phoneTel}`} events={[["call_click", { location: "cta_chat" }]]}>Call {phoneDisplay}</TrackedLink>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} onClick={toggle}>Ask Sunshine</motion.button>
      </div>
    </>
  );
}
