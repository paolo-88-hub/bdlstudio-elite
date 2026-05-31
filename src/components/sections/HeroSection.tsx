"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, ChevronDown } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 40 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0D1B2E]">

      {/* ── Vidéo background ─────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay muted loop playsInline
          className="w-full h-full object-cover opacity-20"
          poster="/images/hero-poster.jpg"
        >
          <source src="/videos/hero-reel.mp4" type="video/mp4" />
        </video>
        {/* Overlay très fort pour que le texte soit toujours lisible */}
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(13,27,46,0.92), rgba(13,27,46,0.75) 50%, #0D1B2E)" }} />
      </div>

      {/* ── Grille décorative ─────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245,166,35,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,166,35,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Orbe orange central ───────────────────────────────────── */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[500px] h-[500px] rounded-full z-[1] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)" }}
      />

      {/* ── Contenu principal ─────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-28">

        {/* Badge localisation */}
        <motion.div
          {...fadeUp(0.1)}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8"
          style={{
            border:     "1px solid rgba(245,166,35,0.35)",
            background: "rgba(245,166,35,0.1)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#F5A623", animation: "pulse 2s infinite" }}
          />
          <span style={{ color: "#F5A623", fontSize: "0.875rem", fontWeight: 500 }}>
            Agence Créative Premium — Yaoundé, Cameroun
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          {...fadeUp(0.2)}
          style={{
            color:      "#FFFFFF",
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: "1.5rem",
            fontSize: "clamp(2.5rem, 7vw, 6rem)",
            fontFamily: "Syne, system-ui, sans-serif",
          }}
        >
          Nous donnons vie
          <br />
          <span style={{ color: "#F5A623" }}>à vos ambitions</span>
          <br />
          <span style={{ color: "rgba(255,255,255,0.2)" }}>visuelles.</span>
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          {...fadeUp(0.35)}
          style={{
            color:      "rgba(255,255,255,0.55)",
            fontSize:   "1.125rem",
            maxWidth:   "42rem",
            margin:     "0 auto 3rem",
            lineHeight: 1.7,
            fontFamily: "DM Sans, system-ui, sans-serif",
          }}
        >
          Audiovisuel · Design graphique · Développement web · Drone · E-Learning.
          Une agence, une vision, un impact.
        </motion.p>

        {/* Boutons CTA */}
        <motion.div
          {...fadeUp(0.5)}
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "1rem" }}
        >
          {/* Bouton principal orange */}
          <Link
            href="/services"
            className="group flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-base
              transition-all duration-300 hover:gap-5"
            style={{
              background: "#F5A623",
              color:      "#0D1B2E",
              fontFamily: "DM Sans, system-ui, sans-serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#FFB94A";
              (e.currentTarget as HTMLElement).style.boxShadow  = "0 0 50px rgba(245,166,35,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#F5A623";
              (e.currentTarget as HTMLElement).style.boxShadow  = "none";
            }}
          >
            Découvrir nos services
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Bouton secondaire outline */}
          <button
            className="group flex items-center gap-3 px-8 py-4 rounded-xl font-medium text-base
              transition-all duration-300"
            style={{
              border:     "1px solid rgba(255,255,255,0.2)",
              color:      "#FFFFFF",
              background: "transparent",
              fontFamily: "DM Sans, system-ui, sans-serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,166,35,0.5)";
              (e.currentTarget as HTMLElement).style.color       = "#F5A623";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.2)";
              (e.currentTarget as HTMLElement).style.color       = "#FFFFFF";
            }}
          >
            <div
              className="w-8 h-8 rounded-full border border-current flex items-center justify-center
                group-hover:bg-[#F5A623]/10 transition-all"
            >
              <Play size={12} fill="currentColor" />
            </div>
            Voir notre showreel
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.65)}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap:                 "2rem",
            maxWidth:            "32rem",
            margin:              "5rem auto 0",
            paddingTop:          "2.5rem",
            borderTop:           "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {[
            { value: "120+",  label: "Projets livrés" },
            { value: "50+",   label: "Clients satisfaits" },
            { value: "5 ans", label: "D'expérience" },
          ].map(({ value, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{
                color:      "#F5A623",
                fontWeight: 900,
                fontSize:   "clamp(1.5rem, 3vw, 2rem)",
                fontFamily: "Syne, system-ui, sans-serif",
              }}>
                {value}
              </div>
              <div style={{
                color:      "rgba(255,255,255,0.35)",
                fontSize:   "0.75rem",
                marginTop:  "0.25rem",
                fontFamily: "DM Sans, system-ui, sans-serif",
              }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Indicateur de scroll ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2
          flex flex-col items-center gap-2"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        <span style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Défiler
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}