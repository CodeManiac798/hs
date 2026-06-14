"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { Reveal } from "./motion";

const SHOTS = [
  { img: "/images/gallery-5.jpg", cap: "A thali for every appetite", ratio: "aspect-[4/5]" },
  { img: "/images/gallery-3.jpg", cap: "Mithai, made fresh & warm", ratio: "aspect-square" },
  { img: "/images/trust-prep.jpg", cap: "Straight off the sizzler", ratio: "aspect-[4/3]" },
  { img: "/images/gallery-1.jpg", cap: "Street-style favourites", ratio: "aspect-[4/3]" },
  { img: "/images/gallery-4.jpg", cap: "Wok-tossed Indo-Chinese", ratio: "aspect-[4/5]" },
  { img: "/images/interior-warm.jpg", cap: "Where families gather", ratio: "aspect-square" },
  { img: "/images/gallery-2.jpg", cap: "Tandoor-fresh breads", ratio: "aspect-[4/3]" },
  { img: "/images/gallery-6.jpg", cap: "Comfort in every bowl", ratio: "aspect-[4/5]" },
];

function Tile({ shot, index }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.08 }}
      className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl shadow-soft ring-1 ring-wood-700/10"
    >
      <img
        src={shot.img}
        alt={shot.cap}
        className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 ${shot.ratio}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-800/85 via-wood-800/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-300">
          Himalaya Sagar
        </span>
        <p className="mt-1 font-serif text-lg text-cream-50">{shot.cap}</p>
      </figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative bg-gradient-to-b from-cream-100 to-cream-50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">
              <Camera className="h-3.5 w-3.5" />
              The Experience
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title mt-4 text-4xl sm:text-5xl">
              A Feast For The Eyes
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-wood-500/85">
              A little taste of what&rsquo;s waiting for you — from sizzling
              plates to the warm corner where your family&rsquo;s next story
              begins.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {SHOTS.map((shot, i) => (
            <Tile key={shot.img} shot={shot} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
