"use client";

import { motion } from "framer-motion";
import { Trophy, Star } from "lucide-react";

const TOP = [
  { rank: 1, title: "Clip — Summer Vibes",    author: "Kevin D.", score: 94, cat: "Audiovisuel" },
  { rank: 2, title: "Affiche Festival Urban", author: "Marie T.", score: 91, cat: "Design" },
  { rank: 3, title: "App Campus Connect",     author: "Paul N.",  score: 88, cat: "Code" },
  { rank: 4, title: "Vue aérienne ENSPY",     author: "Alice M.", score: 85, cat: "Drone" },
  { rank: 5, title: "Teaser CRP",             author: "BDL Studio",score:82, cat: "Audiovisuel" },
];

const PODIUM_STYLE = [
  { color: "#C0C0C0", h: "h-20" },
  { color: "#FFD700", h: "h-28" },
  { color: "#CD7F32", h: "h-16" },
];
const PODIUM_ORDER = [TOP[1], TOP[0], TOP[2]];

export function Leaderboard() {
  return (
    <div className="rounded-2xl p-6 card-bg">
      <div className="flex items-center gap-2 mb-6">
        <Trophy size={20} color="#F5A623" />
        <h3 className="font-display font-bold text-white text-lg">Mur de la gloire</h3>
        <span className="ml-auto text-white/25 text-xs font-body">Ce mois-ci</span>
      </div>

      {/* Podium */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {PODIUM_ORDER.map((entry, i) => {
          const { color, h } = PODIUM_STYLE[i];
          const displayRank  = [2, 1, 3][i];
          return (
            <motion.div key={entry.rank}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`${h} rounded-xl p-3 flex flex-col justify-end text-center relative`}
              style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full
                flex items-center justify-center"
                style={{ background: `${color}20`, border: `2px solid ${color}` }}>
                <span className="font-bold text-xs" style={{ color }}>{displayRank}</span>
              </div>
              <p className="text-white/70 text-xs font-body font-semibold leading-tight line-clamp-2 mb-1">
                {entry.title}
              </p>
              <p className="text-white/30 text-xs font-body">{entry.author}</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Star size={9} color={color} fill={color} />
                <span className="text-xs font-mono font-bold" style={{ color }}>{entry.score}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Rang 4–5 */}
      <div className="space-y-2">
        {TOP.slice(3).map((e, i) => (
          <motion.div key={e.rank}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-all">
            <span className="text-white/20 text-sm font-mono font-bold w-5">{e.rank}</span>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-sm font-body font-medium truncate">{e.title}</p>
              <p className="text-white/30 text-xs font-body">{e.author}</p>
            </div>
            <div className="flex items-center gap-1">
              <Star size={11} color="#F5A623" fill="#F5A623" />
              <span className="text-[#F5A623] text-sm font-mono font-bold">{e.score}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
