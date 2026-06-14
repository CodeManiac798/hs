"use client";

import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Instagram,
  Facebook,
  Star,
  Heart,
} from "lucide-react";
import Logo from "./Logo";
import { Reveal } from "./motion";

const NAV = [
  { label: "About", href: "#story" },
  { label: "Specialities", href: "#specialities" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

const CUISINES = [
  "North Indian",
  "South Indian",
  "Chinese",
  "Snacks & Chaat",
  "Sweets & Mithai",
  "Beverages & Lassi",
];

export default function Footer() {
  return (
    <footer id="visit" className="relative overflow-hidden bg-wood-800 text-cream-100">
      <div className="grain absolute inset-0 opacity-[0.06]" />

      {/* top */}
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* brand */}
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream-100/65">
              Uttam Nagar&rsquo;s trusted family dining destination — serving
              families, flavours and memories with warmth, for generations.
            </p>
            <div className="mt-6 flex items-center gap-1.5 text-gold-300">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
              <span className="ml-2 text-sm text-cream-100/70">
                Loved by Uttam Nagar families
              </span>
            </div>
            <div className="mt-7 flex gap-3">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream-50/8 text-cream-100/80 ring-1 ring-cream-100/10 transition-all duration-300 hover:bg-terracotta-600 hover:text-cream-50"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* explore */}
          <div className="lg:col-span-2">
            <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-300/90">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-cream-100/70 transition-colors hover:text-cream-50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* cuisines */}
          <div className="lg:col-span-3">
            <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-300/90">
              Our Kitchens
            </h4>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CUISINES.map((c) => (
                <li key={c} className="text-sm text-cream-100/70">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div className="lg:col-span-3">
            <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-300/90">
              Visit Us
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-cream-100/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-400" />
                <span>
                  Main Market, Uttam Nagar,
                  <br />
                  New Delhi – 110059
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-400" />
                <span>Open daily · 9:00 AM – 11:00 PM</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-400" />
                <a href="tel:+911100000000" className="hover:text-cream-50">
                  +91 11 0000 0000
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-400" />
                <a href="mailto:hello@himalayasagar.in" className="hover:text-cream-50">
                  hello@himalayasagar.in
                </a>
              </li>
            </ul>
            <a href="#order" className="btn-primary mt-7">
              Order Online
            </a>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="relative border-t border-cream-100/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-xs text-cream-100/55">
            © {new Date().getFullYear()} Himalaya Sagar. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-cream-100/55">
            Made with <Heart className="h-3.5 w-3.5 fill-terracotta-500 text-terracotta-500" /> for the
            families of Uttam Nagar
          </p>
        </div>
      </div>
    </footer>
  );
}
