"use client";

import { useState }           from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection }    from "@/components/ui/AnimatedSection";
import { DropZone }           from "@/components/review/DropZone";
import { ProjectRadarChart }  from "@/components/review/RadarChart";
import { Leaderboard }        from "@/components/review/Leaderboard";
import { Star, MessageSquare, Clock, Send } from "lucide-react";
import { formatTimestamp }    from "@/lib/utils";

const RADAR_DATA = [
  { subject: "Créativité",  score: 90 },
  { subject: "Technique",   score: 85 },
  { subject: "Originalité", score: 95 },
  { subject: "Lisibilité",  score: 78 },
  { subject: "Impact",      score: 92 },
];

const INIT_COMMENTS = [
  { time: 15, author: "Marie T.",   text: "La transition à 0:15 est parfaite, bien jouée !" },
  { time: 42, author: "Paul N.",    text: "Le color grading ici donne un rendu vraiment cinéma." },
  { time: 78, author: "BDL Studio", text: "Belle maîtrise du rythme par rapport à la musique." },
];

export default function ReviewPage() {
  const [tab,          setTab]     = useState<"explorer"|"soumettre">("explorer");
  const [comments,     setComments] = useState(INIT_COMMENTS);
  const [newComment,   setNew]     = useState("");
  const [commentTime,  setTime]    = useState("");

  const addComment = () => {
    if (!newComment || !commentTime) return;
    setComments((p) => [...p, { time: Number(commentTime), author: "Toi", text: newComment }].sort((a,b) => a.time - b.time));
    setNew(""); setTime("");
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <div className="relative py-16 px-6 text-center mb-8 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-4">Communauté créative</span>
            <h1 className="font-display font-extrabold text-white text-5xl sm:text-6xl leading-none mb-4">Review Hub</h1>
            <p className="text-white/45 font-body text-lg max-w-2xl mx-auto">Soumets ton travail, reçois des critiques constructives, progresse.</p>
          </AnimatedSection>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-10 border-b border-white/8 pb-4">
          {(["explorer","soumettre"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl text-sm font-body font-medium capitalize transition-all ${
                tab === t ? "bg-[#F5A623] text-[#0D1B2E]" : "text-white/45 hover:text-white"
              }`}>
              {t === "explorer" ? "Explorer les projets" : "Soumettre mon travail"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Explorer */}
          {tab === "explorer" && (
            <motion.div key="explorer" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="card-bg rounded-3xl p-6">
                    <div className="flex items-start justify-between mb-5">
                      <div>
                        <h2 className="font-display font-bold text-white text-xl">Clip — Summer Vibes</h2>
                        <p className="text-white/35 text-sm font-body">par Kevin D.</p>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
                        style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.25)" }}>
                        <Star size={14} color="#F5A623" fill="#F5A623" />
                        <span className="text-[#F5A623] font-mono font-bold text-sm">92/100</span>
                      </div>
                    </div>
                    {/* Vidéo placeholder */}
                    <div className="aspect-video rounded-2xl flex items-center justify-center mb-5 relative overflow-hidden"
                      style={{ background: "#080F1A", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
                      <button className="w-16 h-16 rounded-full flex items-center justify-center z-10 relative"
                        style={{ background: "#F5A623" }}>
                        <span className="text-[#0D1B2E] font-bold text-xl ml-0.5">▶</span>
                      </button>
                    </div>
                    <ProjectRadarChart data={RADAR_DATA} title="Évaluation détaillée" />
                  </div>

                  {/* Commentaires time-codés */}
                  <div className="card-bg rounded-3xl p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <MessageSquare size={18} color="#F5A623" />
                      <h3 className="font-display font-bold text-white text-lg">Commentaires time-codés</h3>
                    </div>
                    <div className="space-y-3 mb-5">
                      {comments.map((c, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <button className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 flex-shrink-0"
                            style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.25)" }}>
                            <Clock size={11} color="#F5A623" />
                            <span className="text-[#F5A623] text-xs font-mono">{formatTimestamp(c.time)}</span>
                          </button>
                          <div className="flex-1 rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                            <p className="text-[#F5A623] text-xs font-body font-semibold mb-1">{c.author}</p>
                            <p className="text-white/65 text-sm font-body">{c.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-white/5 pt-4 flex gap-2">
                      <input type="number" placeholder="sec" value={commentTime} onChange={(e) => setTime(e.target.value)}
                        className="w-20 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm font-mono outline-none focus:border-[#F5A623]/40 transition-all" />
                      <input type="text" placeholder="Ton commentaire..." value={newComment} onChange={(e) => setNew(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addComment()}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm font-body outline-none focus:border-[#F5A623]/40 transition-all" />
                      <button onClick={addComment}
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#F5A623] hover:bg-[#FFB94A] transition-all">
                        <Send size={15} color="#0D1B2E" />
                      </button>
                    </div>
                  </div>
                </div>
                <div><Leaderboard /></div>
              </div>
            </motion.div>
          )}

          {/* Soumettre */}
          {tab === "soumettre" && (
            <motion.div key="soumettre" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto">
              <div className="card-bg rounded-3xl p-8">
                <h2 className="font-display font-bold text-white text-2xl mb-2">Soumettre un projet</h2>
                <p className="text-white/35 font-body text-sm mb-7">Upload ton travail pour recevoir des retours constructifs.</p>
                <div className="space-y-4">
                  <div>
                    <label className="text-white/50 text-sm font-body block mb-1.5">Titre du projet</label>
                    <input type="text" placeholder="Ex: Clip musical — Artiste XYZ"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm outline-none focus:border-[#F5A623]/40 transition-all" />
                  </div>
                  <div>
                    <label className="text-white/50 text-sm font-body block mb-1.5">Catégorie</label>
                    <select className="w-full bg-[#0D1B2E] border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm outline-none focus:border-[#F5A623]/40">
                      <option value="">Choisir…</option>
                      {["Audiovisuel","Design graphique","Développement","Drone"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-white/50 text-sm font-body block mb-1.5">Fichier</label>
                    <DropZone onFileAccepted={(f) => console.log("File:", f.name)} accept="both" />
                  </div>
                  <div>
                    <label className="text-white/50 text-sm font-body block mb-1.5">Description</label>
                    <textarea rows={3} placeholder="Décris ton travail, le contexte, les défis relevés…"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm outline-none focus:border-[#F5A623]/40 transition-all resize-none" />
                  </div>
                  <button className="w-full bg-[#F5A623] text-[#0D1B2E] py-4 rounded-xl font-body font-bold text-base hover:bg-[#FFB94A] transition-all hover:shadow-[0_0_40px_rgba(245,166,35,0.4)]">
                    Soumettre pour review
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
