"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { BookOpen, Play, Clock, Users, ArrowRight, TrendingUp } from "lucide-react";

const COURSES_PREVIEW = [
  { id: "1", title: "Montage Premiere Pro — zéro à l'autonomie", level: "Débutant",      levelColor: "#10B981", duration: 480, students: 234, price: 0 },
  { id: "2", title: "Color grading cinématographique",           level: "Intermédiaire", levelColor: "#F5A623", duration: 240, students: 89,  price: 25000 },
  { id: "3", title: "Motion design After Effects",               level: "Intermédiaire", levelColor: "#F5A623", duration: 360, students: 67,  price: 35000 },
  { id: "4", title: "Réalisation de clips musicaux",             level: "Avancé",        levelColor: "#EF4444", duration: 600, students: 45,  price: 55000 },
];

const PROGRESS = [
  { label: "Premiere Pro — Module 1", pct: 100 },
  { label: "Premiere Pro — Module 2", pct: 75 },
  { label: "Premiere Pro — Module 3", pct: 20 },
];

export function ELearningPreview() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 px-6" style={{ background: "rgba(8,15,26,0.6)" }}>
      <div className="max-w-7xl mx-auto">

        {/* En-tête */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
              Formations vidéo
            </span>
            <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl leading-[1.05]">
              Apprends le<br /><span className="text-[#F5A623]">montage pro</span>
            </h2>
          </div>
          <div className="flex gap-8">
            {[["500+","Apprenants"],["35+h","Contenu"],["96%","Satisfaction"]].map(([v,l]) => (
              <div key={l} className="text-center">
                <div className="font-display font-bold text-white text-2xl">{v}</div>
                <div className="text-white/35 text-xs font-body">{l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Progression */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 rounded-2xl p-6"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={18} color="#F5A623" />
              <span className="font-display font-bold text-white text-lg">Ma progression</span>
            </div>
            <div className="space-y-5">
              {PROGRESS.map(({ label, pct }) => (
                <div key={label}>
                  <div className="flex justify-between mb-2">
                    <span className="text-white/60 text-sm font-body">{label}</span>
                    <span className="text-[#F5A623] text-sm font-mono font-bold">{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <motion.div className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${pct}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                      style={{ background: pct === 100 ? "linear-gradient(90deg,#F5A623,#FFD700)" : "#F5A623" }} />
                  </div>
                </div>
              ))}
            </div>
            <Link href="/e-learning"
              className="flex items-center justify-center gap-2 mt-8 bg-[#F5A623]/10
                border border-[#F5A623]/25 text-[#F5A623] rounded-xl py-3 text-sm
                font-body font-semibold hover:bg-[#F5A623]/20 transition-all">
              Voir mon dashboard <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Catalogue */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {COURSES_PREVIEW.map((c, i) => (
              <motion.div key={c.id}
                initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="rounded-2xl overflow-hidden group card-bg card-bg-hover transition-all">
                {/* Thumb */}
                <div className="aspect-video relative flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#112240,#080F1A)" }}>
                  <motion.div className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(245,166,35,0.85)" }}
                    whileHover={{ scale: 1.1 }}>
                    <Play size={18} fill="#0D1B2E" color="#0D1B2E" style={{ marginLeft: 2 }} />
                  </motion.div>
                  {/* Niveau */}
                  <span className="absolute top-3 left-3 text-xs font-body font-bold rounded-full px-2.5 py-1"
                    style={{ background: `${c.levelColor}20`, color: c.levelColor, border: `1px solid ${c.levelColor}30` }}>
                    {c.level}
                  </span>
                  {/* Prix */}
                  <span className="absolute top-3 right-3 text-xs font-body font-bold rounded-full px-2.5 py-1"
                    style={{ background: c.price === 0 ? "rgba(16,185,129,0.2)" : "rgba(245,166,35,0.15)",
                             color: c.price === 0 ? "#10B981" : "#F5A623",
                             border: `1px solid ${c.price === 0 ? "rgba(16,185,129,0.3)" : "rgba(245,166,35,0.25)"}` }}>
                    {c.price === 0 ? "Gratuit" : `${(c.price / 1000).toFixed(0)}k FCFA`}
                  </span>
                </div>
                {/* Info */}
                <div className="p-4">
                  <h3 className="font-display font-bold text-white text-sm leading-snug mb-2
                    group-hover:text-[#F5A623] transition-colors line-clamp-2">
                    {c.title}
                  </h3>
                  <div className="flex items-center gap-3 text-white/30 text-xs font-body">
                    <span className="flex items-center gap-1"><Clock size={10} /> {c.duration >= 60 ? `${Math.floor(c.duration/60)}h` : `${c.duration}min`}</span>
                    <span className="flex items-center gap-1"><Users size={10} /> {c.students}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }} className="text-center mt-12">
          <Link href="/e-learning"
            className="inline-flex items-center gap-2 bg-[#F5A623] text-[#0D1B2E]
              px-8 py-4 rounded-xl font-body font-bold hover:bg-[#FFB94A] transition-all
              hover:shadow-[0_0_40px_rgba(245,166,35,0.4)]">
            <BookOpen size={18} /> Accéder à la plateforme
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
