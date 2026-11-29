"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CATS, PROGRAMS } from "@/lib/data";
import Doodle from "./Doodle";
import TrackedLink from "./TrackedLink";
import { track } from "@/lib/analytics";

function Card({ p, i }) {
  const [flip, setFlip] = useState(false);
  const tilt = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9][i % 6];
  const chips = Array.isArray(p.chips) ? p.chips : [];
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.85, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0, rotate: tilt }} exit={{ opacity: 0, scale: 0.85 }} transition={{ type: "spring", stiffness: 220, damping: 22 }} className="card-wrap" whileHover={{ y: -10, rotate: 0 }}>
      <motion.div className="card" animate={{ rotateY: flip ? 180 : 0 }} transition={{ type: "spring", stiffness: 150, damping: 18 }} onClick={() => {
        if (!flip) track("program_card_flip", { program_id: String(p.id), program_title: p.title });
        setFlip(!flip);
      }}>
        <div className="face front" style={{ background: p.color }}>
          <span className="stamp">{p.age}</span>
          {p.imageUrl ? (
            // Signed R2 URLs are short-lived; skip next/image optimizer cache.
            <img src={p.imageUrl} alt="" className="ico card-art" width={160} height={120} />
          ) : (
            <Doodle n={p.icon} size={96} className="ico" />
          )}
          <h3>{p.title}</h3>
          <p className="hand">{p.tag}</p>
          <small className="hand">tap to flip ↻</small>
        </div>
        <div className="face back">
          <h4 className="hand">Goal &amp; approach</h4>
          <p>{p.goal}</p>
          {chips.length > 0 && (
            <div className="chips">{chips.map((c) => <span key={c}>{c}</span>)}</div>
          )}
          <TrackedLink
            href="#contact"
            className="btn btn-sm"
            events={[
              ["program_inquire_click", { program_id: String(p.id), program_title: p.title }],
              ["cta_click", { cta_id: "program_inquire" }],
            ]}
            onClick={(e) => e.stopPropagation()}
          >
            Inquire now
          </TrackedLink>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Soft filter: match cat, or if filter would blank the grid show all (API rows have no taxonomy). */
function softFilter(programs, cat) {
  if (cat === "All") return programs;
  const matched = programs.filter((p) => (p.cat || "Therapy") === cat);
  if (matched.length === 0) return programs;
  return matched;
}

export default function Programs({ programs = PROGRAMS }) {
  const [cat, setCat] = useState("All");
  const list = softFilter(programs, cat);
  return (
    <section id="services" className="section programs">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="head">
        <span className="hand note">designed for ages 2 to 10</span>
        <h2>Our programs</h2>
        <div className="tabs">
          {CATS.map((c) => (
            <button key={c} type="button" onClick={() => {
                track("program_filter", { filter: c });
                setCat(c);
              }} className={cat === c ? "on" : ""}>
              {cat === c && <motion.i layoutId="tab" className="bubble" />}
              <span>{c}</span>
            </button>
          ))}
        </div>
      </motion.div>
      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">{list.map((p, i) => <Card key={p.id} p={p} i={i} />)}</AnimatePresence>
      </motion.div>
    </section>
  );
}
