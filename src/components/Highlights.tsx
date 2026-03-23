"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

function Counter({ from, to, duration = 2, suffix = "", isFloat = false }: { from: number, to: number, duration?: number, suffix?: string, isFloat?: boolean }) {
  const count = useMotionValue(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration });
      return controls.stop;
    }
  }, [inView, count, to, duration]);

  const display = useTransform(count, (v) =>
    isFloat ? v.toFixed(1) + suffix : Math.round(v) + suffix
  );

  return <motion.span ref={ref}>{display}</motion.span>;
}

const stats = [
  {
    value: 60,
    suffix: "+",
    label: "Yıllık Gelenek",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    value: 5.0,
    isFloat: true,
    suffix: "",
    label: "Google Puanı",
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    value: 100,
    suffix: "%",
    label: "Aile Dostu",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function Highlights() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="absolute inset-0 bg-dark-gradient pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group flex flex-col items-center text-center p-8 rounded-2xl border border-bakir/10 bg-surface/50 hover:border-bakir/30 transition-all duration-500"
            >
              <div className="text-bakir mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <span className="text-3xl sm:text-4xl font-heading font-bold text-cream mb-1">
                <Counter from={0} to={stat.value} duration={2} suffix={stat.suffix} isFloat={stat.isFloat} />
              </span>
              <span className="text-sm text-cream-muted tracking-wide">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
