"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PARTNERS = [
  "ENSPY", "Club ENSPY", "Partenaire Tech", "Label Musique",
  "Média Yaoundé", "Startup Hub", "Agence Comm", "Event Pro",
];

export function PartnersSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-24 px-6" style={{ background: "rgba(8,15,26,0.5)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="text-center mb-12">
          <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
            Ils nous font confiance
          </span>
          <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl">Nos Partenaires</h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {PARTNERS.map((name, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.07 }}
              className="h-16 rounded-xl flex items-center justify-center card-bg card-bg-hover transition-all">
              <span className="font-display font-bold text-white/30 text-sm group-hover:text-white/60 transition-colors">
                {name}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }} className="text-center">
          <Link href="/partenaires"
            className="inline-flex items-center gap-2 border border-white/15 text-white/60
              px-7 py-3 rounded-xl font-body font-medium text-sm hover:border-[#F5A623]/35
              hover:text-[#F5A623] transition-all">
            Voir tous les partenaires <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
