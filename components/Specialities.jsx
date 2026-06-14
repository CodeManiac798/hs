"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./motion";

const CATS = [
  {
    name: "North Indian",
    img: "/images/spec-north.jpg",
    tag: "House Speciality",
    desc: "Slow-cooked gravies, tandoori breads and rich, buttery classics that taste like a celebration on every plate.",
    items: ["Paneer Butter Masala", "Dal Makhani", "Chole Bhature", "Tandoori Roti"],
    span: "lg:col-span-6 lg:row-span-2",
    big: true,
  },
  {
    name: "South Indian",
    img: "/images/spec-south.jpg",
    tag: "Freshly Griddled",
    desc: "Crisp dosas, soft idlis and piping-hot sambar — comfort from the South.",
    items: ["Masala Dosa", "Idli Vada", "Uttapam"],
    span: "lg:col-span-6",
  },
  {
    name: "Chinese",
    img: "/images/spec-chinese.jpg",
    tag: "Wok-Tossed",
    desc: "Indo-Chinese favourites with a fiery, smoky kick.",
    items: ["Hakka Noodles", "Chilli Paneer", "Manchurian"],
    span: "lg:col-span-3",
  },
  {
    name: "Snacks & Sweets",
    img: "/images/spec-snacks.jpg",
    tag: "Tea-Time Joy",
    desc: "Golden snacks and traditional mithai to finish on a sweet note.",
    items: ["Samosa", "Tikki", "Gulab Jamun"],
    span: "lg:col-span-3",
  },
];

function Card({ cat, index }) {
  return (
    <motion.a
      href="#menu"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      className={`group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[1.6rem] shadow-soft ring-1 ring-wood-700/10 ${cat.span} ${
        cat.big ? "min-h-[420px] lg:min-h-full" : ""
      }`}
    >
      <img
        src={cat.img}
        alt={cat.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-800/92 via-wood-800/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-700/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* tag */}
      <span className="absolute left-5 top-5 rounded-full bg-cream-50/15 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-cream-50 backdrop-blur-md ring-1 ring-cream-100/20">
        {cat.tag}
      </span>

      <span className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-cream-50/15 text-cream-50 ring-1 ring-cream-100/25 backdrop-blur-md transition-all duration-300 group-hover:bg-terracotta-500 group-hover:text-cream-50">
        <ArrowUpRight className="h-4 w-4" />
      </span>

      <div className="relative z-10 p-6">
        <h3
          className={`font-serif text-cream-50 ${
            cat.big ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {cat.name}
        </h3>
        <p
          className={`mt-2 max-w-md text-cream-100/85 ${
            cat.big ? "text-base" : "text-sm"
          }`}
        >
          {cat.desc}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {cat.items.map((it) => (
            <span
              key={it}
              className="rounded-full border border-cream-100/25 bg-cream-50/5 px-3 py-1 text-[0.72rem] font-medium text-cream-100/90"
            >
              {it}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

export default function Specialities() {
  return (
    <section
      id="specialities"
      className="relative bg-gradient-to-b from-cream-50 to-cream-100 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Signature Specialities</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title mt-4 text-4xl sm:text-5xl">
              Something For Every Craving
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-wood-500/85">
              Four kitchens, one table. From buttery North Indian gravies to
              crisp dosas and wok-tossed Chinese — there&rsquo;s a favourite here
              for everyone in the family.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          {CATS.map((cat, i) => (
            <Card key={cat.name} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
