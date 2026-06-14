"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, UtensilsCrossed, Phone } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { label: "About", href: "#story" },
  { label: "Specialities", href: "#specialities" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const onCream = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          onCream
            ? "bg-cream-100/90 shadow-[0_10px_30px_-20px_rgba(74,51,32,0.5)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" aria-label="Himalaya Sagar — home">
            <Logo tone={onCream ? "dark" : "light"} />
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  onCream
                    ? "text-wood-600 hover:text-terracotta-600"
                    : "text-cream-50/90 hover:text-cream-50"
                }`}
              >
                {l.label}
                <span className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-terracotta-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+911100000000"
              className={`hidden items-center gap-2 text-sm font-semibold md:inline-flex ${
                onCream ? "text-wood-600" : "text-cream-50/90"
              }`}
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">Reserve a Table</span>
            </a>
            <a
              href="#order"
              className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:inline-flex ${
                onCream
                  ? "bg-terracotta-600 text-cream-50 hover:bg-maroon-600 shadow-soft"
                  : "bg-cream-50 text-wood-700 hover:bg-cream-100 shadow-soft"
              }`}
            >
              <UtensilsCrossed className="h-4 w-4" />
              Order Online
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
                onCream
                  ? "bg-wood-600/10 text-wood-700"
                  : "bg-cream-50/15 text-cream-50 backdrop-blur"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-wood-800/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-cream-100 px-7 pb-10 pt-24 shadow-card"
            >
              <div className="flex flex-col gap-1">
                {LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                    className="border-b border-wood-500/10 py-4 font-serif text-2xl text-wood-700"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>
              <a
                href="#order"
                onClick={() => setOpen(false)}
                className="btn-primary mt-8 w-full"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Order Online
              </a>
              <a
                href="#visit"
                onClick={() => setOpen(false)}
                className="btn-ghost mt-3 w-full"
              >
                Visit Restaurant
              </a>
              <p className="mt-auto pt-8 text-sm leading-relaxed text-wood-500/80">
                Uttam Nagar, New Delhi
                <br />
                Open daily · 9:00 AM – 11:00 PM
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
