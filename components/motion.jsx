"use client";

import { motion } from "framer-motion";

/* Shared easing — a soft, warm ease used across the site */
export const easeWarm = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeWarm },
  },
};

export const stagger = (gap = 0.12, delay = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: gap, delayChildren: delay },
  },
});

/* Reveal wrapper — fades + lifts content in once when scrolled into view */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  as = "div",
  amount = 0.25,
  once = true,
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.8, ease: easeWarm, delay }}
    >
      {children}
    </MotionTag>
  );
}

/* Group + items: parent staggers children that use `fadeUp` */
export function RevealGroup({
  children,
  className = "",
  gap = 0.12,
  delay = 0,
  amount = 0.2,
}) {
  return (
    <motion.div
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}
