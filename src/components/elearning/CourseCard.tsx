"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock, BookOpen, Users, Lock } from "lucide-react";
import type { Course } from "@/lib/supabase";
import { formatDuration, getLevelColor } from "@/lib/utils";

interface Props {
  course:     Course;
  onEnroll?:  (id: string) => void;
}

export function CourseCard({ course, onEnroll }: Props) {
  const [hovered, setHovered] = useState(false);
  const levelColor = getLevelColor(course.level);

  return (
    <motion.div
      className="rounded-2xl overflow-hidden card-bg card-bg-hover transition-all duration-300 cursor-pointer"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden"
        style={{ background: "linear-gradient(135deg,#112240,#080F1A)" }}>
        <motion.div className="absolute inset-0 flex items-center justify-center z-10"
          initial={{ opacity: 0 }} animate={{ opacity: hovered ? 1 : 0 }}
          style={{ background: "rgba(13,27,46,0.6)" }}>
          <motion.div className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: "#F5A623" }}
            initial={{ scale: 0.8 }} animate={{ scale: hovered ? 1 : 0.8 }}>
            <Play size={22} fill="#0D1B2E" color="#0D1B2E" style={{ marginLeft: 2 }} />
          </motion.div>
        </motion.div>
        {/* Niveau */}
        <span className="absolute top-3 left-3 z-20 text-xs rounded-full px-2.5 py-1 font-body font-bold"
          style={{ background: `${levelColor}20`, color: levelColor, border: `1px solid ${levelColor}40` }}>
          {course.level}
        </span>
        {/* Prix */}
        <span className="absolute top-3 right-3 z-20 text-xs rounded-full px-2.5 py-1 font-body font-bold"
          style={course.price === 0
            ? { background: "rgba(16,185,129,0.2)", color: "#10B981", border: "1px solid rgba(16,185,129,0.3)" }
            : { background: "rgba(13,27,46,0.8)", color: "#F5A623", border: "1px solid rgba(255,255,255,0.1)" }}>
          {course.price === 0 ? "Gratuit" : `${(course.price/1000).toFixed(0)}k FCFA`}
        </span>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-display font-bold text-white text-base leading-snug mb-2
          group-hover:text-[#F5A623] transition-colors line-clamp-2">
          {course.title}
        </h3>
        <p className="text-white/35 text-sm font-body leading-relaxed mb-3 line-clamp-2">
          {course.description}
        </p>
        <div className="flex items-center gap-3 text-white/30 text-xs font-body mb-4">
          <span className="flex items-center gap-1"><Clock size={11} /> {formatDuration(course.duration_minutes)}</span>
          <span className="flex items-center gap-1"><BookOpen size={11} /> {course.modules_count} modules</span>
          <span className="flex items-center gap-1"><Users size={11} /> {course.students_count}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: "rgba(245,166,35,0.2)" }}>
              <span className="text-[#F5A623] text-xs font-bold">{course.instructor[0]}</span>
            </div>
            <span className="text-white/35 text-xs font-body">{course.instructor}</span>
          </div>
          <button onClick={() => onEnroll?.(course.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-body font-bold
              bg-[#F5A623] text-[#0D1B2E] hover:bg-[#FFB94A] transition-all">
            {course.price === 0 ? <><Play size={11} fill="currentColor" /> Commencer</> : <><Lock size={11} /> S'inscrire</>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
