"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
const Polaroid = ({ cap, cls, speed, bg, img }) => (
  <figure className={`polaroid ${cls}`} data-speed={speed}>
    <div className="photo" style={{ background: bg }}>
      {img && (
        <Image src={img} alt={cap} fill sizes="280px" style={{ objectFit: "cover" }} />
      )}
    </div>
    <figcaption className="hand">{cap}</figcaption>
  </figure>
);

export default function Place() {
  const root = useRef();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".polaroid").forEach((el) =>
        gsap.to(el, { yPercent: -parseFloat(el.dataset.speed) * 22, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } }));
      gsap.from(".place-copy > *", { y: 50, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: ".place-copy", start: "top 80%" } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section id="about" ref={root} className="section place">
      <div className="place-copy">
        <span className="hand note">our little corner of Angeles</span>
        <h2>A safe place to grow</h2>
        <p>Our hub is meant to feel like a second home. Bright colors, soft corners and patient, expert care, so your child walks in curious and leaves proud.</p>
      </div>
      <div className="collage">
        <Polaroid cap="Activities corner  " cls="b" speed={1.2} bg="linear-gradient(135deg,#6FA3C7,#B796C0)" img="/image2.jpg" />
        <Polaroid cap="Play time" cls="a" speed={0.5} bg="linear-gradient(135deg,#F4B63E,#E0654A)" img="/image1.jpg" />
        <Polaroid cap="Reading corner" cls="c" speed={0.8} bg="linear-gradient(135deg,#8DB580,#6FA3C7)" img="/image3.jpg" />
      </div>
    </section>
  );
}
