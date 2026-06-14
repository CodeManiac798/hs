"use client";

import { motion } from "framer-motion";
import {
  Sprout,
  SprayCan,
  Leaf,
  BadgeCheck,
  HandHeart,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "./motion";

const CARDS = [
  {
    icon: Sprout,
    title: "Fresh Ingredients",
    desc: "Vegetables, paneer and spices sourced fresh and prepped the same day.",
  },
  {
    icon: SprayCan,
    title: "Hygienic Preparation",
    desc: "A spotless kitchen, careful hands and standards we never cut corners on.",
  },
  {
    icon: Leaf,
    title: "Pure Vegetarian Kitchen",
    desc: "100% vegetarian — separate, dedicated and exactly what families trust.",
  },
  {
    icon: BadgeCheck,
    title: "Consistent Quality",
    desc: "The dal you loved last year tastes just the same today. Every single visit.",
  },
];

export default function Trust() {
  return (
    <section className="relative bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — heading + image */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Trust &amp; Hygiene</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mt-4 text-4xl sm:text-5xl">
                Good Food Starts
                <br />
                With Trust
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-wood-500/85">
                When you bring your family to our table, you&rsquo;re trusting us
                with their wellbeing. We don&rsquo;t take that lightly — and it
                shows in every detail, from kitchen to plate.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="relative mt-9 overflow-hidden rounded-[1.6rem] shadow-card ring-1 ring-wood-700/10">
                <img
                  src="/images/trust-prep.jpg"
                  alt="Freshly prepared food served hot from the kitchen"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-800/80 via-wood-800/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-400 text-wood-800">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <p className="text-sm font-medium leading-snug text-cream-50">
                    Cooked fresh, served hot — the way good food should be.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — cards */}
          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {CARDS.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                    delay: i * 0.08,
                  }}
                  className="group rounded-2xl border border-wood-600/10 bg-cream-100 p-6 transition-all duration-400 hover:-translate-y-1 hover:border-terracotta-400/40 hover:shadow-soft"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-terracotta-600/10 text-terracotta-600 transition-colors duration-300 group-hover:bg-terracotta-600 group-hover:text-cream-50">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-wood-700">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-wood-500/80">
                    {c.desc}
                  </p>
                </motion.div>
              ))}

              {/* wide promise card */}
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                className="flex items-center gap-5 rounded-2xl bg-gradient-to-br from-maroon-600 to-wood-700 p-6 text-cream-50 shadow-soft sm:col-span-2"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-400/20 ring-1 ring-gold-300/30">
                  <HandHeart className="h-7 w-7 text-gold-300" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-cream-50">
                    Warm Hospitality
                  </h3>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-cream-100/80">
                    Above everything, you&rsquo;re served with a genuine smile —
                    because to us, every guest is family.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
