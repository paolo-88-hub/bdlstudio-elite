"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

interface Props {
  label:       string;
  progress:    number; // 0–100
  color?:      string;
  showBadge?:  boolean;
}

export function ProgressBar({ label, progress, color = "#F5A623", showBadge }: Props) {
  const done = progress >= 100;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-white/60 text-sm font-body">{label}</span>
        <div className="flex items-center gap-2">
          {done && showBadge && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
              className="w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: "#F5A623" }}>
              <Trophy size={10} color="#0D1B2E" />
            </motion.div>
          )}
          <span className="text-sm font-mono font-bold" style={{ color }}>{progress}%</span>
        </div>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
        <motion.div className="h-full rounded-full relative"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          style={{
            background: done
              ? `linear-gradient(90deg, ${color}, #FFD700)`
              : `linear-gradient(90deg, ${color}99, ${color})`,
          }}>
          <div className="absolute inset-y-0 right-0 w-4 bg-gradient-to-r from-transparent to-white/20 rounded-full" />
        </motion.div>
      </div>
    </div>
  );
}
