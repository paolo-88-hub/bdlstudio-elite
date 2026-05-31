import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Target, Zap, Heart, Users, ArrowRight } from "lucide-react";

const VALUES = [
  { icon: Target, title: "Excellence",     desc: "Chaque livrable doit dépasser les attentes. On ne livre pas, on impressionne.", color: "#F5A623" },
  { icon: Zap,    title: "Innovation",     desc: "Adopter les dernières technologies pour offrir toujours mieux à nos clients.",  color: "#9F7AEA" },
  { icon: Heart,  title: "Passion",        desc: "On aime ce qu'on fait. Et ça se voit dans chaque pixel, chaque frame.",        color: "#EF4444" },
  { icon: Users,  title: "Collaboration",  desc: "Vos projets sont nos projets. On s'implique comme si c'était le nôtre.",       color: "#10B981" },
];

const TIMELINE = [
  { year: "2021", event: "Création de BDL Studio à Yaoundé" },
  { year: "2022", event: "Premiers clients — identités visuelles & clips musicaux" },
  { year: "2023", event: "Lancement des services drone et développement web" },
  { year: "2024", event: "Concert CRP — 500 personnes, billetterie QR intégrée" },
  { year: "2025", event: "Lancement de la plateforme E-Learning BDL Elite" },
];

export default function AProposPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28">
          <AnimatedSection>
            <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-4">Notre histoire</span>
            <h1 className="font-display font-extrabold text-white text-5xl sm:text-6xl leading-none mb-6">
              Qui sommes-<span className="text-gradient-orange">nous ?</span>
            </h1>
            <p className="text-white/55 text-lg font-body leading-relaxed mb-5">
              BDL Studio est une agence créative premium fondée à Yaoundé, Cameroun. On combine expertise technique et vision artistique pour livrer des contenus qui marquent les esprits.
            </p>
            <p className="text-white/35 font-body leading-relaxed mb-8">
              Audiovisuel, design graphique, développement web & mobile, drone — tout sous un même toit, avec la même exigence. Chaque projet mérite une approche sur mesure.
            </p>
            <div className="grid grid-cols-3 gap-5">
              {[["25+","Projets"],["Une dizaine","Clients"],["3","Ans"]].map(([v,l]) => (
                <div key={l} className="card-bg rounded-2xl p-4 text-center">
                  <div className="font-display font-bold text-[#F5A623] text-2xl">{v}</div>
                  <div className="text-white/35 text-xs font-body mt-1">{l}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative">
              <div className="aspect-square max-w-sm mx-auto rounded-3xl card-bg overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full border-4 border-[#F5A623] flex items-center justify-center mx-auto mb-4">
                      <span className="font-display font-bold text-[#F5A623] text-2xl">BDL</span>
                    </div>
                    <p className="font-display font-bold text-white text-xl">STUDIO</p>
                    <p className="text-white/35 text-sm font-body">Yaoundé · Cameroun</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#F5A623] rounded-2xl px-5 py-3">
                <p className="font-display font-bold text-[#0D1B2E] text-2xl">N°1</p>
                <p className="text-[#0D1B2E] text-xs font-body font-semibold">Agence créative</p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Valeurs */}
        <AnimatedSection delay={0.1} className="mb-28">
          <h2 className="font-display font-extrabold text-white text-4xl text-center mb-12">Ce qui nous définit</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card-bg rounded-2xl p-6 text-center hover:border-[#F5A623]/20 transition-all">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                  <Icon size={22} color={color} />
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{title}</h3>
                <p className="text-white/35 text-sm font-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <AnimatedSection delay={0.1} className="mb-28">
          <h2 className="font-display font-extrabold text-white text-4xl text-center mb-12">Notre parcours</h2>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#F5A623] to-transparent" />
            <div className="space-y-7">
              {TIMELINE.map(({ year, event }, i) => (
                <div key={year} className="flex items-start gap-6 pl-14 relative">
                  <div className="absolute left-4 top-1.5 w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: "#0D1B2E", border: "2px solid #F5A623" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
                  </div>
                  <span className="font-mono text-[#F5A623] text-sm font-medium flex-shrink-0 mt-0.5">{year}</span>
                  <p className="text-white/65 font-body">{event}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center card-bg rounded-3xl p-12">
          <h2 className="font-display font-extrabold text-white text-4xl mb-4">Rejoignez l'aventure BDL</h2>
          <p className="text-white/40 font-body mb-8 max-w-xl mx-auto">Que vous soyez client, partenaire ou futur collaborateur, on a hâte de travailler avec vous.</p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 bg-[#F5A623] text-[#0D1B2E]
              px-8 py-4 rounded-xl font-body font-bold hover:bg-[#FFB94A] transition-all hover:gap-4">
            Entrons en contact <ArrowRight size={18} />
          </Link>
        </AnimatedSection>
      </div>
    </div>
  );
}
