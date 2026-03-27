"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const words = [
  "La inteligencia", "artificial", "no reemplaza", "a las personas.",
  "Las", "potencia.", "Nosotros", "te damos", "las herramientas",
  "para operar", "al siguiente", "nivel."
];

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section ref={ref} className="relative py-40 px-6 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 80%)",
        }}
      />

      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="tracking-cinema text-xs uppercase text-[#c9a84c] mb-16"
          style={{ fontFamily: "var(--font-raleway)" }}
        >
          Nuestra filosofía
        </motion.p>

        <p
          className="text-3xl md:text-5xl leading-relaxed font-bold"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          {words.map((word, i) => (
            <AnimatedWord key={i} word={word} index={i} total={words.length} />
          ))}
        </p>
      </div>
    </section>
  );
}

function AnimatedWord({ word, index, total }: { word: string; index: number; total: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  const isGold = ["potencia.", "nivel."].includes(word);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0.1 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={`inline-block mr-3 mb-2 ${isGold ? "text-[#c9a84c]" : "text-white"}`}
    >
      {word}
    </motion.span>
  );
}
