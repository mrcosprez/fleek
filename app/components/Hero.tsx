"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, #050505 100%)",
          }}
        />
      </div>

      {/* Floating orbs */}
      {mounted && (
        <>
          <motion.div
            className="absolute rounded-full blur-3xl"
            style={{
              width: 600,
              height: 600,
              background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)",
              top: "10%",
              left: "60%",
            }}
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute rounded-full blur-3xl"
            style={{
              width: 400,
              height: 400,
              background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
              bottom: "20%",
              left: "5%",
            }}
            animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="tracking-cinema text-xs uppercase mb-8 text-gold"
          style={{ fontFamily: "var(--font-raleway)" }}
        >
          Inteligencia Artificial
        </motion.p>

        {/* Main title */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-7xl md:text-9xl font-black tracking-tight leading-none text-glow"
            style={{
              fontFamily: "var(--font-cinzel)",
              background: "linear-gradient(180deg, #ffffff 0%, #c9a84c 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            EL FUTURO
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="text-7xl md:text-9xl font-black tracking-tight leading-none"
            style={{
              fontFamily: "var(--font-cinzel)",
              color: "#c9a84c",
            }}
          >
            ES AHORA
          </motion.h1>
        </div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="cin-line w-48 mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="text-lg md:text-xl max-w-xl leading-relaxed text-white/60"
          style={{ fontFamily: "var(--font-raleway)", fontWeight: 300 }}
        >
          Transformamos tu negocio con inteligencia artificial de vanguardia.
          <br />
          Automatización, agentes IA, y mucho más.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href="#services"
            className="group relative px-10 py-4 border border-[#c9a84c] text-[#c9a84c] tracking-cinema text-xs uppercase overflow-hidden transition-all duration-500 hover:text-black"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            <span
              className="absolute inset-0 bg-[#c9a84c] translate-y-full group-hover:translate-y-0 transition-transform duration-500"
            />
            <span className="relative z-10">Ver Servicios</span>
          </a>
          <a
            href="#contact"
            className="tracking-cinema text-xs uppercase text-white/40 hover:text-white transition-colors duration-300"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            Contactar →
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span
          className="tracking-ultra text-[9px] uppercase text-white/30"
          style={{ fontFamily: "var(--font-raleway)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-[#c9a84c] to-transparent"
        />
      </motion.div>
    </section>
  );
}
