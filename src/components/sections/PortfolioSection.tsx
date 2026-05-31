"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup, useInView } from "framer-motion";
import { Video, Palette, Code2, Wind, ArrowRight } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  { id: "all",         label: "Tous",        icon: null },
  { id: "audiovisuel", label: "Audiovisuel", icon: Video },
  { id: "design",      label: "Design",      icon: Palette },
  { id: "code",        label: "Code",        icon: Code2 },
  { id: "drone",       label: "Drone",       icon: Wind },
];

const PROJECTS = [
  { id: 1, title: "Concert CRP — Clip officiel",        category: "audiovisuel", tags: ["Montage","Color grading"],   year: "2024", bg: "from-[#1a3040] to-[#0a1520]" },
  { id: 2, title: "BDL Studio — Identité visuelle",     category: "design",      tags: ["Branding","Motion"],        year: "2024", bg: "from-[#2a1a40] to-[#0a0a20]" },
  { id: 3, title: "PipoMarket — App mobile",             category: "code",        tags: ["React Native","Firebase"],  year: "2024", bg: "from-[#0a2a1a] to-[#0a1510]" },
  { id: 4, title: "Vue aérienne Yaoundé",                category: "drone",       tags: ["DJI","4K"],                year: "2024", bg: "from-[#1a2040] to-[#080f20]" },
  { id: 5, title: "MediPass — Dashboard",                category: "code",        tags: ["React","Node.js"],          year: "2024", bg: "from-[#2a1a20] to-[#150a10]" },
  { id: 6, title: "Affiche CRP Afroworld",              category: "design",      tags: ["Photoshop","Illustrator"],   year: "2024", bg: "from-[#1a2a10] to-[#0a150a]" },
];

export function PortfolioSection() {
  const [active, setActive] = useState("all");
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = PROJECTS.filter((p) => active === "all" || p.category === active);

  return (
    <section ref={ref} id="portfolio" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="text-center mb-14">
          <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
            Nos réalisations
          </span>
          <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl">Portfolio</h2>
        </motion.div>

        {/* Filtres */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }} className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button key={cat.id} onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-body font-medium transition-all duration-200 ${
                  active === cat.id
                    ? "bg-[#F5A623] text-[#0D1B2E] shadow-[0_0_25px_rgba(245,166,35,0.4)]"
                    : "border border-white/12 text-white/55 hover:border-white/25 hover:text-white"
                }`}>
                {Icon && <Icon size={14} />}
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Grille */}
        <LayoutGroup>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div key={p.id} layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
                  style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  {/* Fond gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.bg}`} />
                  {/* Overlay hover */}
                  <div className="absolute inset-0 bg-[#0D1B2E]/80 opacity-0 group-hover:opacity-100
                    transition-all duration-300 flex flex-col justify-end p-6 z-10">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {p.tags.map((t) => (
                        <span key={t} className="text-xs rounded-full px-3 py-1 font-body"
                          style={{ background: "rgba(245,166,35,0.2)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.3)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display font-bold text-white text-lg">{p.title}</h3>
                    <span className="text-white/35 text-sm font-body">{p.year}</span>
                  </div>
                  {/* Année */}
                  <div className="absolute top-3 right-3 z-10 rounded-lg px-2 py-1"
                    style={{ background: "rgba(13,27,46,0.7)", backdropFilter: "blur(8px)" }}>
                    <span className="text-white/45 text-xs font-mono">{p.year}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {/* Lien voir tout */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }} className="text-center mt-12">
          <Link href="/services"
            className="inline-flex items-center gap-2 border border-white/15 text-white/70
              px-8 py-3.5 rounded-xl font-body font-medium hover:border-[#F5A623]/40
              hover:text-[#F5A623] transition-all">
            Voir tous les projets <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
