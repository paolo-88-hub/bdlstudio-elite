"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CourseCard }       from "@/components/elearning/CourseCard";
import { ProgressBar }      from "@/components/elearning/ProgressBar";
import { BookOpen, Award, TrendingUp, Video, Scissors, Layers, Film } from "lucide-react";
import type { Course } from "@/lib/supabase";

const COURSES: Course[] = [
  { id:"1", title:"Montage Premiere Pro — zéro à l'autonomie",    description:"Maîtrise les bases et techniques avancées du montage pour produire des vidéos professionnelles.", thumbnail_url:"", preview_url:"", duration_minutes:480, level:"débutant",      modules_count:12, price:0,     instructor:"BDL Studio", students_count:234, created_at:"" },
  { id:"2", title:"Color grading cinématographique",              description:"Techniques professionnelles de colorimétrie pour donner un look cinéma à vos vidéos.",              thumbnail_url:"", preview_url:"", duration_minutes:240, level:"intermédiaire", modules_count:8,  price:25000, instructor:"BDL Studio", students_count:89,  created_at:"" },
  { id:"3", title:"Motion design After Effects",                  description:"Créez des animations et effets visuels qui captivent l'audience dès les premières secondes.",       thumbnail_url:"", preview_url:"", duration_minutes:360, level:"intermédiaire", modules_count:10, price:35000, instructor:"BDL Studio", students_count:67,  created_at:"" },
  { id:"4", title:"Réalisation de clips musicaux",                description:"Le workflow complet pour produire des clips musicaux percutants avec un budget maîtrisé.",          thumbnail_url:"", preview_url:"", duration_minutes:600, level:"avancé",        modules_count:16, price:55000, instructor:"BDL Studio", students_count:45,  created_at:"" },
];

const PATHS = [
  { icon: Video,    label: "Tournage & Capture",  modules: 4 },
  { icon: Scissors, label: "Montage narratif",    modules: 6 },
  { icon: Layers,   label: "Effets & Motion",     modules: 5 },
  { icon: Film,     label: "Export & Diffusion",  modules: 3 },
];

const MY_PROGRESS = [
  { label: "Premiere Pro — Module 1", progress: 100 },
  { label: "Premiere Pro — Module 2", progress: 75 },
  { label: "Premiere Pro — Module 3", progress: 20 },
  { label: "Color Grading — Module 1", progress: 0 },
];

const FILTERS = ["all","gratuit","débutant","intermédiaire","avancé"];

export default function ELearningPage() {
  const [filter, setFilter] = useState("all");

  const filtered = COURSES.filter((c) => {
    if (filter === "all")    return true;
    if (filter === "gratuit") return c.price === 0;
    return c.level === filter;
  });

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <div className="relative py-20 px-6 overflow-hidden mb-8">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D1B2E]" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <AnimatedSection className="text-center">
            <span className="inline-flex items-center gap-2 border border-[#F5A623]/30 bg-[#F5A623]/10
              rounded-full px-4 py-2 text-[#F5A623] text-sm font-body font-medium mb-6">
              <BookOpen size={14} /> Espace Formations
            </span>
            <h1 className="font-display font-extrabold text-white text-5xl sm:text-7xl leading-none mb-6">
              Apprends le<span className="text-gradient-orange block">montage vidéo pro</span>
            </h1>
            <p className="text-white/45 text-lg font-body max-w-2xl mx-auto mb-10">
              Des formations concrètes par des praticiens. Pas de théorie inutile — que du pratique.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-10 text-white/35 text-sm font-body">
              {[["500+","Apprenants"],["35+h","Contenu"],["4","Formations"],["96%","Satisfaction"]].map(([v,l]) => (
                <div key={l} className="text-center">
                  <div className="font-display font-bold text-white text-2xl">{v}</div>
                  <div>{l}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Parcours */}
        <AnimatedSection delay={0.1} className="mb-16">
          <h2 className="font-display font-extrabold text-white text-3xl text-center mb-10">Parcours recommandé</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PATHS.map(({ icon: Icon, label, modules }, i) => (
              <div key={label} className="card-bg rounded-2xl p-5 text-center relative">
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(245,166,35,0.2)" }}>
                  <span className="text-[#F5A623] text-xs font-mono">{i+1}</span>
                </div>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.2)" }}>
                  <Icon size={20} color="#F5A623" />
                </div>
                <h3 className="font-body font-semibold text-white text-sm mb-1">{label}</h3>
                <p className="text-white/25 text-xs font-body">{modules} modules</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Progression */}
        <AnimatedSection delay={0.15} className="mb-16">
          <div className="card-bg rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp size={20} color="#F5A623" />
              <h2 className="font-display font-bold text-white text-xl">Ma progression</h2>
              <span className="ml-auto text-white/25 text-sm font-body">Connecte-toi pour sauvegarder</span>
            </div>
            <div className="space-y-5">
              {MY_PROGRESS.map((p) => (
                <ProgressBar key={p.label} label={p.label} progress={p.progress} showBadge />
              ))}
            </div>
            <div className="border-t border-white/5 pt-5 mt-5">
              <p className="text-white/25 text-xs font-body uppercase tracking-wider mb-3">Badges obtenus</p>
              <div className="flex gap-3">
                {["Débutant","Assidu"].map((badge) => (
                  <div key={badge} className="flex items-center gap-2 rounded-xl px-3 py-2"
                    style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.25)" }}>
                    <Award size={14} color="#F5A623" />
                    <span className="text-[#F5A623] text-xs font-body font-semibold">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Catalogue */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between mb-8">
            <h2 className="font-display font-extrabold text-white text-3xl">Catalogue</h2>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-xl text-xs font-body font-medium capitalize transition-all ${
                    filter === f ? "bg-[#F5A623] text-[#0D1B2E]" : "border border-white/10 text-white/45 hover:text-white"
                  }`}>
                  {f === "all" ? "Tout" : f}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} onEnroll={(id) => console.log("Enroll:", id)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
