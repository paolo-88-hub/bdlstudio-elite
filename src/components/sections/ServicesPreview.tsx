"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Video, Palette, Code2, Wind, ArrowRight, CheckCircle } from "lucide-react";

const SERVICES = [
  {
    id: "audiovisuel", icon: Video,   label: "Audiovisuel",
    tagline: "Vos histoires méritent d'être vues",
    desc: "Clips musicaux, films institutionnels et motion design avec une touche cinématographique premium.",
    color: "#F5A623",  number: "01",
    features: ["Tournage 4K / 6K", "Montage & Color grading", "Motion graphics"],
    href: "/services#audiovisuel",
  },
  {
    id: "design", icon: Palette, label: "Design graphique",
    tagline: "L'identité visuelle qui impose le respect",
    desc: "Branding, affiches, UI/UX et social media kits. On donne une âme inoubliable à votre marque.",
    color: "#9F7AEA",  number: "02",
    features: ["Logo & charte graphique", "Affiches & flyers HD", "Social media kit"],
    href: "/services#design",
  },
  {
    id: "code", icon: Code2,    label: "Développement",
    tagline: "Du code qui performe, des apps qui convertissent",
    desc: "Sites Next.js, apps React Native, systèmes de billetterie et intégration Mobile Money.",
    color: "#10B981",  number: "03",
    features: ["Sites & applications web", "Apps iOS & Android", "Paiement Mobile Money"],
    href: "/services#code",
  },
  {
    id: "drone", icon: Wind,    label: "Drone",
    tagline: "Le monde vu d'en haut, en 4K",
    desc: "Prises de vues aériennes pour événements, immobilier et clips vidéo.",
    color: "#60A5FA",  number: "04",
    features: ["Vidéo 4K / 60fps", "Photos aériennes RAW", "Couverture événements"],
    href: "/services#drone",
  },
];

export function ServicesPreview() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
              Ce qu'on fait
            </span>
            <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Nos domaines<br /><span className="text-white/25">d'expertise</span>
            </h2>
          </div>
          <Link href="/services"
            className="group flex items-center gap-2 text-[#F5A623] font-body font-semibold
              text-sm hover:gap-4 transition-all flex-shrink-0">
            Voir tous les services <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Grille */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.id}
                variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } } }}
                className="group relative rounded-2xl p-6 flex flex-col gap-5 transition-all duration-300 overflow-hidden card-bg"
                style={{ "--hover-border": s.color } as React.CSSProperties}
                whileHover={{ y: -4, borderColor: s.color + "40", background: s.color + "0A" }}
              >
                {/* Numéro déco */}
                <span className="absolute top-4 right-5 font-display font-black text-6xl leading-none
                  select-none pointer-events-none opacity-[0.06] transition-opacity group-hover:opacity-[0.15]"
                  style={{ color: s.color }}>{s.number}</span>
                {/* Icône */}
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0
                  transition-transform group-hover:scale-110"
                  style={{ background: s.color + "14", border: `1px solid ${s.color}30` }}>
                  <Icon size={22} color={s.color} />
                </div>
                {/* Texte */}
                <div>
                  <p className="font-body text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: s.color }}>{s.tagline}</p>
                  <h3 className="font-display font-extrabold text-white text-xl leading-tight mb-2">{s.label}</h3>
                  <p className="text-white/40 text-sm font-body leading-relaxed">{s.desc}</p>
                </div>
                {/* Features */}
                <ul className="flex flex-col gap-2 mt-auto">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle size={13} color={s.color} className="flex-shrink-0" />
                      <span className="text-white/55 text-sm font-body">{f}</span>
                    </li>
                  ))}
                </ul>
                {/* Lien */}
                <Link href={s.href}
                  className="flex items-center gap-1.5 text-sm font-body font-semibold
                    w-fit transition-all group/link hover:gap-3"
                  style={{ color: s.color }}>
                  En savoir plus <ArrowRight size={14} />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
          {[
            { value: "120+",  label: "Projets livrés",     color: "#F5A623" },
            { value: "50+",   label: "Clients satisfaits", color: "#9F7AEA" },
            { value: "5 ans", label: "D'expérience",       color: "#10B981" },
            { value: "24h",   label: "Délai de réponse",   color: "#60A5FA" },
          ].map(({ value, label, color }) => (
            <div key={label}
              className="flex flex-col items-center justify-center py-7 px-4 text-center"
              style={{ background: "rgba(255,255,255,0.03)" }}>
              <span className="font-display font-black text-3xl leading-none mb-1.5" style={{ color }}>{value}</span>
              <span className="text-white/30 text-xs font-body">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
