import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader }   from "@/components/ui/SectionHeader";
import { Video, Palette, Code2, Wind, CheckCircle, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    id: "audiovisuel", icon: Video, label: "Audiovisuel", color: "#F5A623", number: "01",
    tagline: "Vos histoires méritent d'être vues",
    desc: "Clips musicaux, films institutionnels, reportages événementiels et motion design. Chaque projet bénéficie d'une direction artistique soignée et d'un rendu cinématographique premium.",
    features: ["Tournage 4K / 6K Cinema","Montage & Color grading","Motion graphics & animations","Habillage sonore & mixage","Sous-titres & localisation","Livraison express 72h"],
    packages: [
      { name: "Essentiel", price: "150 000 FCFA", dur: "1 journée de tournage" },
      { name: "Premium",   price: "350 000 FCFA", dur: "2 jours + motion", popular: true },
      { name: "Elite",     price: "Sur devis",    dur: "Production complète" },
    ],
  },
  {
    id: "design", icon: Palette, label: "Design graphique", color: "#9F7AEA", number: "02",
    tagline: "L'identité visuelle qui impose le respect",
    desc: "Branding, identité visuelle, affiches événementielles, supports print et digitaux. On donne une âme visuelle inoubliable à votre marque.",
    features: ["Logo & charte graphique complète","Affiches & flyers haute résolution","Mockups & supports print","UI/UX design d'interfaces","Social media kit","Fichiers AI, PDF, PNG, SVG"],
    packages: [
      { name: "Identité",    price: "80 000 FCFA",  dur: "Logo + charte" },
      { name: "Événement",   price: "45 000 FCFA",  dur: "Affiche + flyer", popular: true },
      { name: "Branding 360°",price: "Sur devis",   dur: "Package complet" },
    ],
  },
  {
    id: "code", icon: Code2, label: "Développement", color: "#10B981", number: "03",
    tagline: "Du code qui performe, des apps qui convertissent",
    desc: "Sites vitrines, e-commerce, applications mobiles, systèmes de billetterie, dashboards. On code votre vision avec les dernières technologies.",
    features: ["Sites Next.js / React haute performance","Apps React Native (iOS & Android)","Intégration paiement Mobile Money","Systèmes de billetterie sur mesure","Dashboards admin & analytics","APIs REST & base de données Supabase"],
    packages: [
      { name: "Site vitrine", price: "200 000 FCFA", dur: "2–3 semaines" },
      { name: "App mobile",   price: "500 000 FCFA", dur: "4–6 semaines", popular: true },
      { name: "Système custom",price: "Sur devis",   dur: "Selon scope" },
    ],
  },
  {
    id: "drone", icon: Wind, label: "Drone", color: "#60A5FA", number: "04",
    tagline: "Le monde vu d'en haut, en 4K",
    desc: "Prises de vues aériennes pour événements, immobilier, tourisme et clips vidéo. Des angles uniques qui changent la perception.",
    features: ["Drone DJI Pro — vidéo 4K/60fps","Photos aériennes RAW haute résolution","Cartographie et inspection","Couverture événements en live","Montage & livraison rapide","Assurance & conformité réglementaire"],
    packages: [
      { name: "Session photo",      price: "60 000 FCFA",  dur: "2h de vol" },
      { name: "Session vidéo",      price: "100 000 FCFA", dur: "Demi-journée", popular: true },
      { name: "Couverture événement",price: "Sur devis",   dur: "Journée complète" },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <div className="relative py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-4">
              Nos expertises
            </span>
            <h1 className="font-display font-extrabold text-white text-5xl sm:text-7xl leading-none mb-6">
              Services<span className="text-gradient-orange block">Premium</span>
            </h1>
            <p className="text-white/45 text-lg sm:text-xl font-body max-w-2xl mx-auto">
              Une agence multidisciplinaire pour couvrir tous vos besoins créatifs et techniques, avec la même exigence de qualité.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-6 space-y-28">
        {SERVICES.map((s, i) => {
          const Icon   = s.icon;
          const isEven = i % 2 === 0;
          return (
            <AnimatedSection key={s.id} delay={0.1}>
              <div id={s.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${isEven ? "" : "lg:grid-flow-col-dense"}`}>
                {/* Infos */}
                <div className={isEven ? "" : "lg:col-start-2"}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
                      <Icon size={22} color={s.color} />
                    </div>
                    <span className="font-mono text-sm font-medium" style={{ color: s.color }}>
                      {s.number} — {s.label}
                    </span>
                  </div>
                  <p className="font-display font-bold text-white/25 text-lg mb-1">{s.tagline}</p>
                  <h2 className="font-display font-extrabold text-white text-3xl sm:text-4xl mb-5 leading-tight">{s.label}</h2>
                  <p className="text-white/45 font-body leading-relaxed mb-7">{s.desc}</p>
                  <ul className="space-y-2.5 mb-8">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-white/65 font-body text-sm">
                        <CheckCircle size={14} color={s.color} className="flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact"
                    className="inline-flex items-center gap-2 bg-[#F5A623] text-[#0D1B2E]
                      px-6 py-3 rounded-xl font-body font-bold hover:bg-[#FFB94A]
                      transition-all hover:gap-4">
                    Obtenir un devis <ArrowRight size={16} />
                  </Link>
                </div>
                {/* Tarifs */}
                <div className={`space-y-4 ${isEven ? "" : "lg:col-start-1 lg:row-start-1"}`}>
                  {s.packages.map((pkg) => (
                    <div key={pkg.name} className={`rounded-2xl p-6 transition-all ${pkg.popular ? "border-[#F5A623]/30" : "border-white/8"}`}
                      style={{ background: pkg.popular ? "rgba(245,166,35,0.05)" : "rgba(255,255,255,0.03)", border: `1px solid ${pkg.popular ? "rgba(245,166,35,0.3)" : "rgba(255,255,255,0.08)"}` }}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-display font-bold text-lg" style={{ color: pkg.popular ? "#F5A623" : "#fff" }}>{pkg.name}</h3>
                        {pkg.popular && <span className="text-xs bg-[#F5A623] text-[#0D1B2E] rounded-full px-3 py-1 font-body font-bold">Populaire</span>}
                      </div>
                      <p className="text-white/35 text-sm font-body mb-2">{pkg.dur}</p>
                      <p className="font-display font-extrabold text-white text-2xl">{pkg.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-6 mt-28">
        <AnimatedSection className="text-center rounded-3xl p-12 card-bg">
          <h2 className="font-display font-extrabold text-white text-4xl mb-4">Projet sur mesure ?</h2>
          <p className="text-white/45 font-body mb-8">Décrivez-nous votre vision et on construit l'offre adaptée.</p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 bg-[#F5A623] text-[#0D1B2E]
              px-8 py-4 rounded-xl font-body font-bold hover:bg-[#FFB94A]
              transition-all hover:shadow-[0_0_40px_rgba(245,166,35,0.45)] hover:gap-4">
            Discutons de votre projet <ArrowRight size={18} />
          </Link>
        </AnimatedSection>
      </div>
    </div>
  );
}
