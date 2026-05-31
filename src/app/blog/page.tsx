"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

const CATEGORIES = ["Tous","Tutoriel","Coulisses","Tech","Design","Business"];

const POSTS = [
  { id:"1", slug:"premiere-pro-tips",       title:"10 astuces Premiere Pro pour aller 2x plus vite",          excerpt:"Les raccourcis et workflows que j'utilise au quotidien pour livrer des projets en temps record.",         category:"Tutoriel",  read_time:7,  created_at:"2024-10-15T10:00:00Z", featured:true  },
  { id:"2", slug:"coulisses-concert-crp",   title:"Les coulisses du Concert Ré des Pipos — 10e anniversaire", excerpt:"Comment on a produit un événement pour 500 personnes avec système de billetterie QR intégré.",           category:"Coulisses", read_time:5,  created_at:"2024-09-28T08:00:00Z", featured:false },
  { id:"3", slug:"color-grading-cinema",    title:"Color grading : le look cinéma pour vos vidéos",           excerpt:"De la prise de vue en Log au grade final en Rec.709, le pipeline complet pour des images qui claquent.", category:"Tutoriel",  read_time:9,  created_at:"2024-09-10T09:00:00Z", featured:false },
  { id:"4", slug:"mobile-money-react",      title:"Intégrer Mobile Money dans une app React Native",          excerpt:"MTN MoMo et Orange Money : les APIs, les limites et le code pour accepter des paiements.",              category:"Tech",      read_time:12, created_at:"2024-08-22T14:00:00Z", featured:false },
  { id:"5", slug:"identite-startup",        title:"Créer une identité visuelle forte pour une startup",       excerpt:"Logo, couleurs, typographie — les principes qu'on applique pour que chaque marque ait une âme.",       category:"Design",    read_time:6,  created_at:"2024-07-18T11:00:00Z", featured:false },
  { id:"6", slug:"agence-cameroun",         title:"Lancer une agence créative au Cameroun : retour d'expérience", excerpt:"3 ans après la création de BDL Studio, les leçons apprises et ce que j'aurais voulu savoir.",      category:"Business",  read_time:8,  created_at:"2024-06-05T08:00:00Z", featured:false },
];

export default function BlogPage() {
  const [cat, setCat] = useState("Tous");
  const featured = POSTS.find((p) => p.featured);
  const others   = POSTS.filter((p) => !p.featured && (cat === "Tous" || p.category === cat));

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-14">
          <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">Ressources & actualités</span>
          <h1 className="font-display font-extrabold text-white text-5xl sm:text-6xl">Le Blog BDL</h1>
          <p className="text-white/40 font-body text-lg mt-4 max-w-xl mx-auto">Tutoriels, coulisses de projets, veille tech et conseils pour créatifs.</p>
        </AnimatedSection>

        {/* À la une */}
        {featured && (
          <AnimatedSection delay={0.1} className="mb-14">
            <div className="rounded-3xl overflow-hidden card-bg hover:border-[#F5A623]/20 transition-all border border-white/7">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                <div className="lg:col-span-3 aspect-video lg:aspect-auto min-h-[240px] bg-gradient-to-br from-[#112240] to-[#080F1A] relative">
                  <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
                  <span className="absolute top-4 left-4 bg-[#F5A623] text-[#0D1B2E] text-xs font-body font-bold rounded-full px-3 py-1.5 z-10">À la une</span>
                </div>
                <div className="lg:col-span-2 p-8 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F5A623] border border-[#F5A623]/30 rounded-full px-3 py-1 font-body font-medium mb-4 w-fit">
                    <Tag size={10} /> {featured.category}
                  </span>
                  <h2 className="font-display font-extrabold text-white text-2xl sm:text-3xl leading-tight mb-3">{featured.title}</h2>
                  <p className="text-white/45 font-body text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-white/25 text-xs font-body"><Clock size={11} /> {featured.read_time} min · {formatDate(featured.created_at)}</span>
                    <Link href={`/blog/${featured.slug}`} className="flex items-center gap-1.5 text-[#F5A623] text-sm font-body font-semibold hover:gap-3 transition-all">
                      Lire <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Filtres */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-xl text-sm font-body font-medium transition-all ${
                cat === c ? "bg-[#F5A623] text-[#0D1B2E]" : "border border-white/10 text-white/45 hover:border-white/25 hover:text-white"
              }`}>
              {c}
            </button>
          ))}
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {others.map((post, i) => (
            <motion.article key={post.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card-bg card-bg-hover rounded-2xl overflow-hidden group transition-all">
              <div className="aspect-video bg-gradient-to-br from-[#112240] to-[#080F1A] relative">
                <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-xs text-white/45
                  border border-white/10 rounded-full px-2.5 py-1 font-body"
                  style={{ background: "rgba(13,27,46,0.8)", backdropFilter: "blur(8px)" }}>
                  <Tag size={9} /> {post.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-white text-lg leading-snug mb-2
                  group-hover:text-[#F5A623] transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-white/35 text-sm font-body leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="flex items-center gap-1.5 text-white/25 text-xs font-body">
                    <Clock size={11} /> {post.read_time} min
                  </span>
                  <Link href={`/blog/${post.slug}`}
                    className="flex items-center gap-1.5 text-[#F5A623] text-xs font-body font-semibold hover:gap-3 transition-all">
                    Lire <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
