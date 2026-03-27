"use client";

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <span
          className="tracking-ultra text-xs uppercase text-[#c9a84c]"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          AI Services
        </span>

        <p
          className="text-white/20 text-xs text-center"
          style={{ fontFamily: "var(--font-raleway)" }}
        >
          © {new Date().getFullYear()} · Todos los derechos reservados
        </p>

        <div className="cin-line w-24 hidden md:block" />
      </div>
    </footer>
  );
}
