"use client";

import { motion } from "framer-motion";
import { Sofa, Cake, Baby, HandHeart, ArrowRight } from "lucide-react";
import { Reveal } from "./motion";

const FEATURES = [
  {
    icon: Sofa,
    title: "Spacious Family Seating",
    desc: "Roomy tables and comfortable booths with space for the whole family — strollers and grandparents welcome.",
  },
  {
    icon: Cake,
    title: "Birthdays & Celebrations",
    desc: "From small get-togethers to big occasions, we set the table for your special moments.",
  },
  {
    icon: Baby,
    title: "Kid-Friendly Comfort",
    desc: "A relaxed, safe space where little ones are looked after and fussy eaters find a favourite.",
  },
  {
    icon: HandHeart,
    title: "Calm, Welcoming Vibe",
    desc: "Warm lighting, gentle service and a familiar feeling that makes everyone want to stay longer.",
  },
];

export default function FamilyDining() {
  return (
    <section className="relative overflow-hidden bg-wood-700 py-24 text-cream-50 sm:py-32">
      <div className="grain absolute inset-0 opacity-[0.07]" />
      <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-terracotta-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-maroon-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Image collage */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-card ring-1 ring-cream-100/10">
              <img
                src="/images/family-main.jpg"
                alt="A family enjoying a meal together at Himalaya Sagar"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -24, y: 24 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute -bottom-10 -left-3 w-36 overflow-hidden rounded-2xl border-4 border-wood-700 shadow-card sm:-left-8 sm:w-48"
            >
              <img
                src="/images/family-kitchen.jpg"
                alt="Sharing food and laughter around the table"
                className="aspect-square w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="absolute -right-3 top-6 rounded-2xl bg-cream-50 px-5 py-3 text-center shadow-card sm:-right-6"
            >
              <p className="font-serif text-3xl leading-none text-terracotta-600">
                Seats 120
              </p>
              <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-wood-500">
                Room for everyone
              </p>
            </motion.div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow text-gold-300">Family Dining</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title mt-4 text-4xl text-cream-50 sm:text-5xl">
              Made For Family
              <br />
              Gatherings
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-cream-100/80">
              Some meals are about more than food. They&rsquo;re about the people
              across the table. Himalaya Sagar is built for those moments —
              come as you are, bring everyone, and stay a while.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-x-6 gap-y-7 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={0.1 + i * 0.08}>
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-400/15 ring-1 ring-gold-300/25">
                    <f.icon className="h-5 w-5 text-gold-300" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-cream-50">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream-100/70">
                      {f.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <a href="#visit" className="btn-light mt-10 group">
              Plan your family visit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
