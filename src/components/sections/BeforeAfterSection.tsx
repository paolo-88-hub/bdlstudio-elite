"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BeforeAfterSlider } from "@/components/portfolio/BeforeAfterSlider";
import { Sparkles, Zap, Award } from "lucide-react";

const DIFF = [
  { icon: Zap,      title: "Post-production premium",  desc: "Chaque projet passe par un processus rigoureux de retouche et d'optimisation.", color: "#F5A623" },
  { icon: Sparkles, title: "Œil artistique affûté",     desc: "Une direction artistique cohérente qui transcende le simple travail technique.", color: "#9F7AEA" },
  { icon: Award,    title: "Résultat garanti",           desc: "On ne livre pas avant d'être fiers du résultat. C'est notre engagement.",       color: "#10B981" },
];

export function BeforeAfterSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="avant-apres" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="text-center mb-12">
          <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
            La différence BDL
          </span>
          <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-none mb-4">
            Avant / Après
          </h2>
          <p className="text-white/40 font-body text-lg max-w-xl mx-auto">
            Glisse le curseur pour voir l'impact de notre post-production.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }} className="mb-12">
          <BeforeAfterSlider
            beforeSrc="/images/before-sample.jpg"
            afterSrc="/images/after-sample.jpg"
            beforeLabel="Brut"
            afterLabel="Post-produit"
            showHint={true}
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {DIFF.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.12 }}
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-sm mb-1">{title}</h4>
                <p className="text-white/35 text-xs font-body leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
