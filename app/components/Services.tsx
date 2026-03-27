"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Automatización",
    subtitle: "de Procesos",
    description:
      "Eliminamos las tareas repetitivas de tu negocio. Flujos de trabajo inteligentes que operan 24/7 sin intervención humana.",
    icon: "⚡",
  },
  {
    number: "02",
    title: "Chatbots &",
    subtitle: "Agentes IA",
    description:
      "Asistentes virtuales que aprenden, razonan y actúan. Atención al cliente, ventas y soporte en piloto automático.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Consultoría",
    subtitle: "Estratégica",
    description:
      "Analizamos tu negocio e identificamos dónde la IA genera mayor impacto. Hoja de ruta clara hacia la transformación digital.",
    icon: "◎",
  },
  {
    number: "04",
    title: "Generación de",
    subtitle: "Contenido",
    description:
      "Textos, imágenes, vídeos y campañas creadas por IA. Escala tu producción de contenido sin escalar tu equipo.",
    icon: "✦",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative border border-white/5 p-8 md:p-10 hover:border-[#c9a84c]/40 transition-all duration-700 cursor-default"
      style={{ background: "linear-gradient(135deg, #0d0d0d 0%, #080808 100%)" }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 100%)" }}
      />

      {/* Number */}
      <div
        className="text-6xl font-black mb-6 leading-none select-none transition-colors duration-500"
        style={{
          fontFamily: "var(--font-cinzel)",
          color: "rgba(201,168,76,0.12)",
        }}
      >
        {service.number}
      </div>

      {/* Icon */}
      <div className="text-2xl text-[#c9a84c] mb-4">{service.icon}</div>

      {/* Title */}
      <h3
        className="text-2xl md:text-3xl font-bold leading-tight mb-1 text-white group-hover:text-gold-gradient transition-colors duration-500"
        style={{ fontFamily: "var(--font-cinzel)" }}
      >
        {service.title}
      </h3>
      <h3
        className="text-2xl md:text-3xl font-bold leading-tight mb-6"
        style={{ fontFamily: "var(--font-cinzel)", color: "#c9a84c" }}
      >
        {service.subtitle}
      </h3>

      {/* Line */}
      <div
        className="w-10 h-px mb-6 transition-all duration-700 group-hover:w-full"
        style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }}
      />

      {/* Description */}
      <p
        className="text-white/50 leading-relaxed text-sm group-hover:text-white/70 transition-colors duration-500"
        style={{ fontFamily: "var(--font-raleway)", fontWeight: 300 }}
      >
        {service.description}
      </p>
    </motion.div>
  );
}

export default function Services() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="services" className="relative py-32 px-6">
      {/* Title */}
      <div ref={titleRef} className="text-center mb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="tracking-cinema text-xs uppercase text-[#c9a84c] mb-6"
          style={{ fontFamily: "var(--font-raleway)" }}
        >
          Lo que hacemos
        </motion.p>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "100%" }}
            animate={titleInView ? { y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl font-black"
            style={{
              fontFamily: "var(--font-cinzel)",
              background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            SERVICIOS
          </motion.h2>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={titleInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="cin-line w-24 mx-auto mt-6"
        />
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
        {services.map((service, i) => (
          <ServiceCard key={service.number} service={service} index={i} />
        ))}
      </div>
    </section>
  );
}
