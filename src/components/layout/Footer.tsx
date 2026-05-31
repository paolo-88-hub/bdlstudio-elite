"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, ArrowUpRight, Zap } from "lucide-react";

const NAV = {
  agence: [
    { label: "À propos",    href: "/a-propos" },
    { label: "Services",    href: "/services" },
    { label: "Portfolio",   href: "/#portfolio" },
    { label: "Partenaires", href: "/partenaires" },
    { label: "Blog",        href: "/blog" },
  ],
  plateforme: [
    { label: "E-Learning",  href: "/e-learning" },
    { label: "Review Hub",  href: "/review" },
    { label: "Contact",     href: "/contact" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions" },
    { label: "Confidentialité",  href: "/confidentialite" },
    { label: "CGU",              href: "/cgu" },
  ],
};

// ── Icônes SVG custom pour les réseaux ───────────────────────────────────────

function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
    </svg>
  );
}

function IconYoutube() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" stroke="currentColor" strokeWidth="2"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );
}

function IconWhatsapp() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );
}

function IconTiktok() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const SOCIALS = [
  {
    icon: IconWhatsapp,
    href: "https://wa.me/237600000000",  // ← remplace par ton vrai numéro
    label: "WhatsApp",
    color: "#25D366",
  },
  {
    icon: IconInstagram,
    href: "https://instagram.com/bdlstudio",
    label: "Instagram",
    color: "#E1306C",
  },
  {
    icon: IconFacebook,
    href: "https://facebook.com/bdlstudio",
    label: "Facebook",
    color: "#1877F2",
  },
  {
    icon: IconYoutube,
    href: "https://youtube.com/@bdlstudio",
    label: "YouTube",
    color: "#FF0000",
  },
  {
    icon: IconTiktok,
    href: "https://tiktok.com/@bdlstudio",
    label: "TikTok",
    color: "#FFFFFF",
  },
];

export function Footer() {
  return (
    <footer className="bg-[#080F1A] border-t border-white/5">

      {/* Bande CTA */}
      <div className="border-b border-white/5 bg-[#0D1B2E]">
        <div className="max-w-7xl mx-auto px-6 py-7">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(245,166,35,0.12)", border: "1px solid rgba(245,166,35,0.25)" }}>
                <Zap size={18} color="#F5A623" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base">Prêt à démarrer votre projet ?</p>
                <p className="text-white/40 text-sm font-body">Devis gratuit sous 24h — réponse garantie.</p>
              </div>
            </div>
            <Link href="/contact"
              className="flex items-center gap-2 bg-[#F5A623] text-[#0D1B2E]
                px-6 py-3 rounded-xl font-body font-bold text-sm flex-shrink-0
                hover:bg-[#FFB94A] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.4)]">
              Nous contacter <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Corps du footer */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-5 w-fit">
              <Image
                src="/images/BDLSTUDIO.png"
                alt="BDL Studio"
                width={160}
                height={60}
                className="object-contain h-14 w-auto"
              />
            </Link>
            <p className="text-white/40 text-sm font-body leading-relaxed max-w-xs mb-5">
              Agence créative premium basée à Yaoundé. Audiovisuel, design, développement et drone.
            </p>
            <div className="space-y-2.5 mb-6">
              {[
                { icon: MapPin, text: "Yaoundé, Cameroun" },
                { icon: Mail,   text: "bdlstudio03@gmail.com" },
                { icon: Phone,  text: "+237 6XX XXX XXX" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={13} color="#F5A623" className="flex-shrink-0" />
                  <span className="text-white/50 text-sm font-body">{text}</span>
                </div>
              ))}
            </div>

            {/* Réseaux sociaux */}
            <p className="text-white/25 text-xs font-body uppercase tracking-wider mb-3">
              Suivez-nous
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {SOCIALS.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center
                    transition-all duration-200 group"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background   = `${color}18`;
                    el.style.borderColor  = `${color}50`;
                    el.style.color        = color;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background   = "rgba(255,255,255,0.04)";
                    el.style.borderColor  = "rgba(255,255,255,0.08)";
                    el.style.color        = "rgba(255,255,255,0.5)";
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Agence */}
          <div className="lg:col-span-1">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-5">
              Agence
            </h4>
            <ul className="space-y-3">
              {NAV.agence.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-white/40 hover:text-white text-sm font-body
                      transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-[#F5A623] opacity-0
                      group-hover:opacity-100 transition-opacity" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plateforme */}
          <div className="lg:col-span-1">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-5">
              Plateforme
            </h4>
            <ul className="space-y-3">
              {NAV.plateforme.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-white/40 hover:text-white text-sm font-body
                      transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-[#F5A623] opacity-0
                      group-hover:opacity-100 transition-opacity" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-2">
              Newsletter
            </h4>
            <p className="text-white/40 text-sm font-body leading-relaxed mb-4">
              Tutoriels, coulisses de projets et nouvelles formations dans ta boîte mail.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="ton@email.com"
                required
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-xl
                  px-4 py-2.5 text-white text-sm font-body outline-none
                  focus:border-[#F5A623]/40 transition-all placeholder:text-white/20"
              />
              <button type="submit"
                className="flex-shrink-0 bg-[#F5A623] text-[#0D1B2E] rounded-xl
                  px-4 py-2.5 text-sm font-body font-bold hover:bg-[#FFB94A] transition-all">
                OK
              </button>
            </form>
            <p className="text-white/20 text-xs font-body mt-2">
              Pas de spam. Désabonnement en un clic.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-body">
            © {new Date().getFullYear()}{" "}
            <span className="text-white/40 font-semibold">BDL Studio</span>.
            Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            {NAV.legal.map((l) => (
              <Link key={l.href} href={l.href}
                className="text-white/20 hover:text-white/50 text-xs font-body transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
          <span className="text-[#F5A623]/50 text-xs font-mono font-semibold">
            bdlstudio3.com
          </span>
        </div>
      </div>
    </footer>
  );
}