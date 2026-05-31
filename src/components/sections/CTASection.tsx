"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles, MessageSquare, Video, Code2, Palette, Wind } from "lucide-react";

const QUICK = [
  { icon: Video,   label: "Audiovisuel", href: "/services#audiovisuel", color: "#F5A623" },
  { icon: Palette, label: "Design",      href: "/services#design",      color: "#9F7AEA" },
  { icon: Code2,   label: "Dev web",     href: "/services#code",        color: "#10B981" },
  { icon: Wind,    label: "Drone",       href: "/services#drone",       color: "#60A5FA" },
];

export function CTASection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
          className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
          style={{ background: "linear-gradient(135deg,#112240 0%,#0D1B2E 50%,#0A1A0E 100%)",
                   border: "1px solid rgba(245,166,35,0.18)",
                   boxShadow: "0 0 80px rgba(245,166,35,0.05)" }}>

          {/* Grille */}
          <div className="absolute inset-0 bg-grid-pattern bg-grid pointer-events-none opacity-100" />
          {/* Orbe */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(245,166,35,0.1) 0%, transparent 70%)" }} />

          <div className="relative z-10">
            {/* Badge */}
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-7"
              style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.25)" }}>
              <Sparkles size={13} color="#F5A623" />
              <span className="text-[#F5A623] text-sm font-body font-semibold">Projet en tête ?</span>
            </motion.div>

            {/* Titre */}
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25 }}
              className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-5">
              Transformons votre idée
              <br />
              <span className="text-gradient-orange">en réalité.</span>
            </motion.h2>

            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-white/45 font-body text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Devis gratuit sous 24h. On analyse votre projet et on vous propose
              la meilleure approche créative et technique.
            </motion.p>

            {/* Boutons */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/contact"
                className="group flex items-center gap-2.5 bg-[#F5A623] text-[#0D1B2E]
                  px-8 py-4 rounded-xl font-body font-bold text-base
                  hover:bg-[#FFB94A] transition-all hover:shadow-[0_0_50px_rgba(245,166,35,0.55)] hover:gap-4">
                Démarrer un projet
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/#portfolio"
                className="flex items-center gap-2.5 text-white px-8 py-4 rounded-xl
                  font-body font-medium text-base transition-all
                  hover:text-[#F5A623]"
                style={{ border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.04)" }}>
                Voir nos réalisations
              </Link>
            </motion.div>

            {/* Séparateur */}
            <div className="flex items-center gap-4 max-w-md mx-auto mb-8">
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
              <span className="text-white/25 text-xs font-body uppercase tracking-widest">ou choisissez un service</span>
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
            </div>

            {/* Raccourcis */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {QUICK.map(({ icon: Icon, label, href, color }) => (
                <Link key={label} href={href}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body font-medium
                    transition-all text-white/55"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = `${color}12`; el.style.borderColor = `${color}35`; el.style.color = color;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(255,255,255,0.04)"; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.color = "rgba(255,255,255,0.55)";
                  }}>
                  <Icon size={14} /> {label}
                </Link>
              ))}
              <Link href="/contact"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body font-semibold transition-all"
                style={{ background: "rgba(245,166,35,0.12)", border: "1px solid rgba(245,166,35,0.25)", color: "#F5A623" }}>
                <MessageSquare size={14} /> Discutons
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
