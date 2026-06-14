"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, MapPin, Clock, Phone } from "lucide-react";
import { Reveal } from "./motion";

export default function CTA() {
  return (
    <section id="order" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] shadow-card">
        {/* background */}
        <img
          src="/images/cta-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-maroon-700/95 via-wood-700/90 to-terracotta-700/90" />
        <div className="grain absolute inset-0 opacity-[0.08]" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />

        <div className="relative px-6 py-16 text-center sm:px-12 sm:py-24">
          <Reveal>
            <span className="eyebrow justify-center text-gold-300">
              Your Table Is Ready
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-[1.05] text-cream-50 sm:text-6xl">
              Craving Something Delicious?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream-100/85 sm:text-lg">
              Visit Himalaya Sagar for comforting vegetarian meals your whole
              family will love — or order in and bring the warmth home.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#menu" className="btn-primary bg-cream-50 text-wood-700 hover:bg-cream-100 hover:text-wood-800 group">
                <UtensilsCrossed className="h-4 w-4" />
                View Menu
              </a>
              <a
                href="https://maps.google.com/?q=Himalaya+Sagar+Uttam+Nagar+New+Delhi"
                target="_blank"
                rel="noreferrer"
                className="btn-light group"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mx-auto mt-12 grid max-w-2xl gap-4 border-t border-cream-100/15 pt-8 sm:grid-cols-3">
              {[
                { icon: Clock, t: "Open Daily", s: "9:00 AM – 11:00 PM" },
                { icon: MapPin, t: "Find Us", s: "Uttam Nagar, New Delhi" },
                { icon: Phone, t: "Call Ahead", s: "+91 11 0000 0000" },
              ].map((x) => (
                <div key={x.t} className="flex items-center justify-center gap-3 sm:flex-col sm:gap-1.5 sm:text-center">
                  <x.icon className="h-5 w-5 text-gold-300" />
                  <div className="text-left sm:text-center">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-300/90">
                      {x.t}
                    </p>
                    <p className="text-sm font-medium text-cream-50">{x.s}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
