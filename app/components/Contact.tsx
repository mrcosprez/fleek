"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className="tracking-cinema text-xs uppercase text-[#c9a84c] mb-6"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            Hablemos
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl font-black"
              style={{
                fontFamily: "var(--font-cinzel)",
                background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              CONTACTO
            </motion.h2>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="cin-line w-24 mx-auto mt-6"
          />
        </div>

        {/* Form */}
        {!sent ? (
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
          >
            <Field label="Nombre" type="text" placeholder="Tu nombre" required />
            <Field label="Email" type="email" placeholder="tu@email.com" required />
            <Field label="Empresa" type="text" placeholder="Nombre de tu empresa (opcional)" />
            <div className="flex flex-col gap-2">
              <label
                className="tracking-cinema text-xs uppercase text-white/40"
                style={{ fontFamily: "var(--font-raleway)" }}
              >
                Mensaje
              </label>
              <textarea
                rows={5}
                placeholder="Cuéntame en qué puedo ayudarte..."
                required
                className="bg-transparent border border-white/10 px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/60 transition-colors duration-300 resize-none text-sm"
                style={{ fontFamily: "var(--font-raleway)" }}
              />
            </div>

            <button
              type="submit"
              className="group relative mt-4 py-5 border border-[#c9a84c] text-[#c9a84c] tracking-cinema text-xs uppercase overflow-hidden transition-all duration-500 hover:text-black"
              style={{ fontFamily: "var(--font-raleway)" }}
            >
              <span className="absolute inset-0 bg-[#c9a84c] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative z-10">Enviar Mensaje</span>
            </button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 border border-[#c9a84c]/20"
          >
            <div className="text-4xl text-[#c9a84c] mb-6">✦</div>
            <h3
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: "var(--font-cinzel)" }}
            >
              Mensaje Enviado
            </h3>
            <p
              className="text-white/40 text-sm"
              style={{ fontFamily: "var(--font-raleway)", fontWeight: 300 }}
            >
              Me pondré en contacto contigo en las próximas 24 horas.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  type,
  placeholder,
  required,
}: {
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        className="tracking-cinema text-xs uppercase text-white/40"
        style={{ fontFamily: "var(--font-raleway)" }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        className="bg-transparent border border-white/10 px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/60 transition-colors duration-300 text-sm"
        style={{ fontFamily: "var(--font-raleway)" }}
      />
    </div>
  );
}
