"use client";

import { motion } from "framer-motion";
import { Heart, Soup, CalendarHeart } from "lucide-react";
import { Reveal } from "./motion";

const STATS = [
  { value: "25+", label: "Years of warm hospitality", icon: CalendarHeart },
  { value: "150+", label: "Vegetarian dishes on the menu", icon: Soup },
  { value: "1 Lakh+", label: "Family meals served with love", icon: Heart },
];

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream-100 py-24 sm:py-32">
      {/* soft warm wash */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-terracotta-300/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gold-300/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Image collage */}
        <Reveal className="relative" amount={0.2}>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-card ring-1 ring-wood-600/10">
              <img
                src="/images/story-interior.jpg"
                alt="Warm wooden interior of Himalaya Sagar with traditional brass serveware"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            {/* inset image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute -bottom-8 -right-4 w-40 overflow-hidden rounded-2xl border-4 border-cream-100 shadow-card sm:-right-8 sm:w-52"
            >
              <img
                src="/images/interior-warm.jpg"
                alt="Comfortable family seating at the restaurant"
                className="aspect-square w-full object-cover"
              />
            </motion.div>

            {/* floating legacy badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="absolute -left-4 top-8 rounded-2xl bg-maroon-600 px-5 py-4 text-cream-50 shadow-card sm:-left-8"
            >
              <p className="font-serif text-3xl leading-none">Est.</p>
              <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-300">
                A neighbourhood<br />legacy
              </p>
            </motion.div>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal>
            <span className="eyebrow">Our Story</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title mt-4 text-4xl sm:text-5xl">
              Serving Families,
              <br />
              Flavours &amp; Memories
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="ornament my-7 max-w-xs" />
          </Reveal>

          <Reveal delay={0.2}>
            <p className="max-w-xl text-[1.02rem] leading-relaxed text-wood-500/90">
              For years, Himalaya Sagar has been the table Uttam Nagar gathers
              around. A place where grandparents, parents and little ones share
              the same plate of comfort — where the dal tastes the way you
              remember, and the welcome feels like home.
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-wood-500/90">
              We&rsquo;ve grown, but our promise hasn&rsquo;t changed: pure
              vegetarian food, made fresh, served generously, and trusted by the
              families who keep coming back — one happy meal at a time.
            </p>
          </Reveal>

          <Reveal delay={0.36}>
            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6">
              {STATS.map((s) => (
                <div key={s.label} className="text-center sm:text-left">
                  <s.icon className="mx-auto mb-2 h-5 w-5 text-terracotta-500 sm:mx-0" />
                  <p className="font-serif text-2xl text-wood-700 sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-[0.75rem] leading-snug text-wood-500/70">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.44}>
            <p className="mt-9 font-serif text-xl italic text-terracotta-600">
              &ldquo;Familiar, but elevated.&rdquo;
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
