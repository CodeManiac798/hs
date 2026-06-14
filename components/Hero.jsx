"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Users,
  Sparkles,
  Soup,
  ArrowRight,
  MapPin,
  Star,
} from "lucide-react";

const TRUST = [
  { icon: Leaf, label: "Pure Vegetarian" },
  { icon: Users, label: "Family Friendly" },
  { icon: Sparkles, label: "Hygienic Kitchen" },
  { icon: Soup, label: "Multi-Cuisine" },
];

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="A warm spread of freshly served vegetarian Indian dishes"
          className="h-full w-full object-cover"
        />
        {/* Warm cinematic overlays — layered to turn a bright photo moody + keep text legible */}
        <div className="absolute inset-0 bg-wood-800/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-wood-800/96 via-wood-800/82 to-wood-800/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-wood-800/92 via-wood-800/25 to-wood-800/60" />
        <div className="grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8 sm:pt-36">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-cream-100/25 bg-cream-50/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="flex h-2 w-2 items-center justify-center">
              <span className="absolute h-2 w-2 animate-ping rounded-full bg-gold-400/70" />
              <span className="h-2 w-2 rounded-full bg-gold-400" />
            </span>
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-cream-100">
              Uttam Nagar, New Delhi · Pure Vegetarian
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.3 }}
            className="mt-6 font-serif text-[2.7rem] font-medium leading-[1.02] tracking-[-0.015em] text-cream-50 sm:text-6xl lg:text-[4.6rem]"
          >
            Uttam Nagar&rsquo;s
            <br />
            <span className="italic text-gold-300">Family Favourite.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.45 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/85 sm:text-lg"
          >
            Pure vegetarian flavours, comforting meals, and unforgettable family
            dining — served with warmth for generations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#menu" className="btn-primary group">
              Explore Menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#visit" className="btn-light group">
              <MapPin className="h-4 w-4" />
              Visit Restaurant
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.ul
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.78 }}
            className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3.5 border-t border-cream-100/15 pt-7 sm:grid-cols-4 sm:gap-2"
          >
            {TRUST.map((t) => (
              <li
                key={t.label}
                className="flex items-center gap-2.5 text-cream-100/90"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-400/15 ring-1 ring-gold-300/30">
                  <t.icon className="h-4 w-4 text-gold-300" />
                </span>
                <span className="text-[0.82rem] font-medium leading-tight">
                  {t.label}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Floating review badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease, delay: 1 }}
        className="absolute bottom-10 right-6 z-10 hidden w-60 rounded-2xl border border-cream-100/20 bg-cream-50/10 p-4 backdrop-blur-xl lg:block"
      >
        <div className="flex items-center gap-1 text-gold-300">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <p className="mt-2 text-sm leading-snug text-cream-50">
          &ldquo;Our family&rsquo;s go-to since years. Always fresh, always
          warm.&rdquo;
        </p>
        <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream-100/70">
          Loved by Uttam Nagar families
        </p>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-cream-100/60">
          Scroll
        </span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-cream-100/40 pt-1.5">
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-gold-300"
          />
        </span>
      </motion.div>
    </section>
  );
}
