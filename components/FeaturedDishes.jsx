"use client";

import { motion } from "framer-motion";
import { Plus, Flame, ArrowRight } from "lucide-react";
import { Reveal } from "./motion";

const DISHES = [
  {
    name: "Paneer Butter Masala",
    img: "/images/dish-paneer.jpg",
    desc: "Soft paneer in a velvety tomato-cashew gravy, finished with cream.",
    price: "₹240",
    badge: "Bestseller",
  },
  {
    name: "Chhole Bhature",
    img: "/images/dish-chole.jpg",
    desc: "Fluffy bhature with spiced chickpeas — a Delhi classic done right.",
    price: "₹120",
    badge: "Bestseller",
  },
  {
    name: "Masala Dosa",
    img: "/images/dish-dosa.jpg",
    desc: "Golden-crisp dosa stuffed with masala potato, sambar & chutneys.",
    price: "₹140",
  },
  {
    name: "Dal Makhani",
    img: "/images/dish-dal.jpg",
    desc: "Black lentils simmered overnight in butter for that deep, rich flavour.",
    price: "₹220",
  },
  {
    name: "Butter Naan",
    img: "/images/dish-naan.jpg",
    desc: "Pillowy tandoor-fresh naan brushed with melted butter.",
    price: "₹45",
  },
  {
    name: "Chilli Potato",
    img: "/images/dish-chilli.jpg",
    desc: "Crispy potatoes tossed in a sweet-spicy Indo-Chinese glaze.",
    price: "₹160",
    spicy: true,
  },
  {
    name: "Sweet Lassi",
    img: "/images/dish-lassi.jpg",
    desc: "Thick, chilled yoghurt lassi — the perfect cooling companion.",
    price: "₹80",
  },
];

function VegMark() {
  return (
    <span
      className="grid h-4 w-4 place-items-center rounded-[3px] border border-green-700 bg-white"
      title="Pure Vegetarian"
    >
      <span className="h-2 w-2 rounded-full bg-green-700" />
    </span>
  );
}

function DishCard({ dish, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.07 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-cream-50 shadow-soft ring-1 ring-wood-700/8 transition-all duration-400 hover:-translate-y-1.5 hover:shadow-card"
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <img
          src={dish.img}
          alt={dish.name}
          className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wood-800/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {dish.badge && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-gold-400 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-wood-800 shadow-soft">
            {dish.badge}
          </span>
        )}
        {dish.spicy && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-maroon-600 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-cream-50 shadow-soft">
            <Flame className="h-3 w-3" /> Spicy
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <VegMark />
          <h3 className="font-serif text-lg leading-tight text-wood-700">
            {dish.name}
          </h3>
        </div>
        <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-wood-500/75">
          {dish.desc}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-serif text-xl text-terracotta-600">
            {dish.price}
          </span>
          <button
            aria-label={`Add ${dish.name} to order`}
            className="flex items-center gap-1.5 rounded-full bg-wood-600/8 px-3.5 py-2 text-[0.78rem] font-semibold text-wood-700 transition-all duration-300 hover:bg-terracotta-600 hover:text-cream-50"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedDishes() {
  return (
    <section id="menu" className="relative bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Reveal>
              <span className="eyebrow">From Our Menu</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mt-4 text-4xl sm:text-5xl">
                Customer Favourites
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-wood-500/85">
                The dishes families ask for by name — fresh from our kitchen to
                your table.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <a
              href="#order"
              className="group hidden items-center gap-2 text-sm font-semibold text-terracotta-600 sm:inline-flex"
            >
              See the full menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DISHES.map((dish, i) => (
            <DishCard key={dish.name} dish={dish} index={i} />
          ))}

          {/* CTA tile to fill the grid */}
          <motion.a
            href="#order"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="group flex min-h-[260px] flex-col justify-between rounded-2xl bg-gradient-to-br from-terracotta-600 to-maroon-700 p-6 text-cream-50 shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-card"
          >
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-300">
                Hungry for more?
              </p>
              <h3 className="mt-3 font-serif text-3xl leading-tight">
                150+ vegetarian dishes await
              </h3>
            </div>
            <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-cream-50 px-5 py-2.5 text-sm font-semibold text-wood-700 transition-transform duration-300 group-hover:translate-x-1">
              Explore full menu
              <ArrowRight className="h-4 w-4" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
