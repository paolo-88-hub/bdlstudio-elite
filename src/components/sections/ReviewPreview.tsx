"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Trophy, Star, Upload, ArrowRight } from "lucide-react";

const TOP3 = [
  { rank: 1, title: "Clip — Summer Vibes",  author: "Kevin D.", score: 94, color: "#FFD700" },
  { rank: 2, title: "Affiche Festival",      author: "Marie T.", score: 91, color: "#C0C0C0" },
  { rank: 3, title: "App Campus Connect",    author: "Paul N.",  score: 88, color: "#CD7F32" },
];

export function ReviewPreview() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="text-center mb-14">
          <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
            Communauté créative
          </span>
          <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl">Review Hub</h2>
          <p className="text-white/40 font-body text-lg mt-3 max-w-xl mx-auto">
            Soumets ton travail, reçois des critiques constructives, progresse.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Leaderboard */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="rounded-2xl p-6 card-bg">
            <div className="flex items-center gap-2 mb-6">
              <Trophy size={20} color="#F5A623" />
              <h3 className="font-display font-bold text-white text-lg">Mur de la gloire</h3>
            </div>
            {/* Podium */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[TOP3[1], TOP3[0], TOP3[2]].map((e, i) => {
                const heights = ["h-20", "h-28", "h-16"];
                return (
                  <div key={e.rank}
                    className={`${heights[i]} rounded-xl p-3 flex flex-col justify-end text-center`}
                    style={{ background: `${e.color}10`, border: `1px solid ${e.color}25` }}>
                    <div className="font-display font-bold text-sm" style={{ color: e.color }}>{[2,1,3][i]}</div>
                    <div className="text-white/70 text-xs font-body leading-tight line-clamp-2 mt-1">{e.title}</div>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <Star size={9} color={e.color} fill={e.color} />
                      <span className="font-mono font-bold text-xs" style={{ color: e.color }}>{e.score}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link href="/review"
              className="flex items-center justify-center gap-2 border border-white/12
                text-white/60 rounded-xl py-3 text-sm font-body hover:border-[#F5A623]/30
                hover:text-[#F5A623] transition-all">
              Voir le classement complet <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Soumettre */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="rounded-2xl p-6 card-bg flex flex-col gap-5">
            <h3 className="font-display font-bold text-white text-lg">Soumettre mon travail</h3>
            <p className="text-white/40 font-body text-sm leading-relaxed">
              Upload une vidéo ou une affiche pour recevoir une évaluation détaillée
              sur 5 critères par la communauté BDL.
            </p>
            {/* DropZone aperçu */}
            <div className="border-2 border-dashed rounded-xl p-10 text-center flex-1 flex flex-col
              items-center justify-center gap-3"
              style={{ borderColor: "rgba(255,255,255,0.15)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.25)" }}>
                <Upload size={22} color="#F5A623" />
              </div>
              <p className="text-white/60 font-body text-sm font-semibold">Glisser-déposer ou cliquer</p>
              <p className="text-white/25 font-body text-xs">MP4, MOV, JPG, PNG</p>
            </div>
            <Link href="/review#soumettre"
              className="flex items-center justify-center gap-2 bg-[#F5A623] text-[#0D1B2E]
                py-3.5 rounded-xl font-body font-bold hover:bg-[#FFB94A] transition-all">
              Accéder au Review Hub <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
