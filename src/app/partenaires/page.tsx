import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader }   from "@/components/ui/SectionHeader";
import { ExternalLink, ArrowRight, Handshake } from "lucide-react";

const PARTNERS = [
  { id:"1", name:"ENSPY",          category:"Académique",   desc:"École Nationale Supérieure Polytechnique de Yaoundé", website:"#" },
  { id:"2", name:"Club ENSPY",     category:"Associatif",   desc:"Club des étudiants de l'ENSPY — événements et projets", website:"#" },
  { id:"3", name:"Partenaire Tech",category:"Technologie",  desc:"Solutions digitales pour entreprises camerounaises", website:"#" },
  { id:"4", name:"Label Musique",  category:"Musique",      desc:"Production et distribution musicale au Cameroun", website:"#" },
  { id:"5", name:"Média Yaoundé",  category:"Média",        desc:"Chaîne d'information et de divertissement locale", website:"#" },
  { id:"6", name:"Startup Hub",    category:"Startup",      desc:"Incubateur de startups à impact en Afrique centrale", website:"#" },
];

const PERKS = [
  { title: "Visibilité premium",  desc: "Logo et mention sur le site, réseaux sociaux et supports de communication." },
  { title: "Tarifs préférentiels",desc: "Accès prioritaire à nos services audiovisuels et digitaux à tarif réduit." },
  { title: "Co-création",         desc: "Collaboration sur des projets innovants et des événements co-brandés." },
  { title: "Réseau exclusif",     desc: "Intégration à notre réseau de créatifs et d'entrepreneurs au Cameroun." },
];

export default function PartenairesPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Ils nous font confiance"
          title="Nos Partenaires"
          subtitle="Des organisations qui partagent notre vision de l'excellence créative et de l'innovation au Cameroun."
        />

        {/* Grille partenaires */}
        <AnimatedSection delay={0.1} className="mb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PARTNERS.map((p) => (
              <a key={p.id} href={p.website} target="_blank" rel="noopener noreferrer"
                className="card-bg card-bg-hover rounded-2xl p-6 group transition-all duration-300">
                <div className="h-14 flex items-center justify-center rounded-xl mb-4 transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span className="font-display font-bold text-white/25 text-lg group-hover:text-[#F5A623] transition-colors">
                    {p.name}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-white/60 text-sm font-body leading-relaxed">{p.desc}</p>
                    <span className="inline-block mt-2 text-xs text-[#F5A623]/70 border border-[#F5A623]/20 rounded-full px-2.5 py-0.5 font-body">
                      {p.category}
                    </span>
                  </div>
                  <ExternalLink size={14} className="text-white/20 group-hover:text-[#F5A623] transition-colors flex-shrink-0 mt-0.5" />
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>

        {/* Devenir partenaire */}
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-4">Rejoignez l'écosystème</span>
              <h2 className="font-display font-extrabold text-white text-4xl sm:text-5xl mb-6">
                Devenir<span className="text-gradient-orange block">partenaire</span>
              </h2>
              <p className="text-white/45 font-body leading-relaxed mb-8">
                Vous êtes une entreprise, une institution ou un créateur ? Rejoignez l'écosystème BDL Studio pour amplifier votre visibilité et accéder à notre réseau de talents.
              </p>
              <Link href="/contact"
                className="inline-flex items-center gap-2 bg-[#F5A623] text-[#0D1B2E]
                  px-8 py-4 rounded-xl font-body font-bold hover:bg-[#FFB94A] transition-all hover:gap-4">
                Proposer un partenariat <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERKS.map(({ title, desc }) => (
                <div key={title} className="card-bg rounded-2xl p-5">
                  <Handshake size={18} color="#F5A623" className="mb-3" />
                  <h3 className="font-display font-bold text-white text-sm mb-2">{title}</h3>
                  <p className="text-white/35 text-xs font-body leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
