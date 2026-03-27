"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";

const stats = [
  { value: 80, suffix: "%", label: "Reducción de tareas manuales" },
  { value: 24, suffix: "/7", label: "Operación continua" },
  { value: 10, suffix: "x", label: "Velocidad de producción" },
  { value: 100, suffix: "%", label: "Personalizado para ti" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (value / duration) * 16;
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-24 px-6 border-y border-white/5">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.02), transparent)",
        }}
      />
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: i * 0.12 }}
            className="text-center"
          >
            <div
              className="text-5xl md:text-6xl font-black mb-3 text-glow"
              style={{
                fontFamily: "var(--font-cinzel)",
                background: "linear-gradient(135deg, #c9a84c, #e8c96a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <p
              className="text-white/40 text-xs uppercase tracking-widest"
              style={{ fontFamily: "var(--font-raleway)" }}
            >
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
