"use client";

import { useState } from "react";
import { motion }   from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Send, MapPin, Mail, Phone, Instagram, Youtube, Linkedin } from "lucide-react";
import { isValidEmail } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

type FormData = { name: string; email: string; service: string; message: string };
type Errors   = Partial<Record<keyof FormData, string>>;

const SERVICES_OPT = [
  "Production audiovisuelle",
  "Design graphique",
  "Développement web/mobile",
  "Prise de vue drone",
  "Formation E-Learning",
  "Autre",
];

export default function ContactPage() {
  const [form,    setForm]    = useState<FormData>({ name:"", email:"", service:"", message:"" });
  const [errors,  setErrors]  = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent,    setSent]    = useState(false);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim())               e.name    = "Le nom est requis.";
    if (!isValidEmail(form.email))       e.email   = "Email invalide.";
    if (form.message.trim().length < 20) e.message = "Message trop court (min 20 caractères).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);

    // ✅ ÉTAPE 1 — Sauvegarde dans Supabase
    const { error } = await supabase.from("bdl_contacts").insert([{
      name:    form.name,
      email:   form.email,
      service: form.service,
      message: form.message,
    }]);

    if (error) {
      alert("Erreur lors de l'envoi : " + error.message);
      setSending(false);
      return;
    }

    // ✅ ÉTAPE 2 — Envoi email vers bdlstudio03@gmail.com via Resend
    try {
      await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(form),
      });
    } catch (emailError) {
      // L'email a échoué mais le message est déjà dans Supabase
      // On continue sans bloquer l'utilisateur
      console.error("Erreur email:", emailError);
    }

    setSending(false);
    setSent(true);
    setForm({ name:"", email:"", service:"", message:"" });
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-14">
          <span className="text-[#F5A623] text-sm font-body font-semibold uppercase tracking-[0.2em] block mb-3">
            Parlons de votre projet
          </span>
          <h1 className="font-display font-extrabold text-white text-5xl sm:text-6xl">
            Contactez-nous
          </h1>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* ── Infos de contact ──────────────────────────────────── */}
          <AnimatedSection delay={0.1} className="lg:col-span-2">
            <h2 className="font-display font-bold text-white text-2xl mb-7">
              Restons connectés
            </h2>
            <div className="space-y-1 mb-8">
              {[
                { icon: MapPin, label: "Yaoundé, Cameroun",    sub: "Centre Urbain Nord" },
                { icon: Mail,   label: "hello@bdlstudio3.com", sub: "Réponse sous 24h" },
                { icon: Phone,  label: "+237 6XX XXX XXX",     sub: "Lun–Ven, 8h–18h" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-4 py-4 border-b border-white/6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.2)" }}
                  >
                    <Icon size={17} color="#F5A623" />
                  </div>
                  <div>
                    <p className="text-white/70 font-body font-medium text-sm">{label}</p>
                    <p className="text-white/30 text-xs font-body">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Réseaux sociaux */}
            <div>
              <p className="text-white/25 text-xs font-body uppercase tracking-wider mb-4">
                Suivez-nous
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, href: "https://instagram.com/bdlstudio",        label: "Instagram" },
                  { icon: Youtube,   href: "https://youtube.com/@bdlstudio",          label: "YouTube" },
                  { icon: Linkedin,  href: "https://linkedin.com/company/bdlstudio", label: "LinkedIn" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all
                      hover:border-[#F5A623]/40 hover:bg-[#F5A623]/10"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <Icon size={16} color="rgba(255,255,255,0.5)" />
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* ── Formulaire ────────────────────────────────────────── */}
          <AnimatedSection delay={0.2} className="lg:col-span-3">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-bg rounded-3xl p-12 text-center h-full
                  flex flex-col items-center justify-center gap-5"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)" }}
                >
                  <Send size={28} color="#10B981" />
                </div>
                <h3 className="font-display font-bold text-white text-2xl">
                  Message envoyé !
                </h3>
                <p className="text-white/40 font-body">
                  On vous répond sous 24h. Merci pour votre confiance.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-[#F5A623] text-sm font-body hover:underline"
                >
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="card-bg rounded-3xl p-8 space-y-4">

                {/* Nom + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 text-sm font-body block mb-1.5">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jean Dupont"
                      className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white
                        font-body text-sm outline-none transition-all placeholder:text-white/20
                        ${errors.name
                          ? "border-red-500/50"
                          : "border-white/10 focus:border-[#F5A623]/40"
                        }`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs font-body mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-white/50 text-sm font-body block mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jean@example.com"
                      className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white
                        font-body text-sm outline-none transition-all placeholder:text-white/20
                        ${errors.email
                          ? "border-red-500/50"
                          : "border-white/10 focus:border-[#F5A623]/40"
                        }`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs font-body mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="text-white/50 text-sm font-body block mb-1.5">
                    Service souhaité
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-[#0D1B2E] border border-white/10 rounded-xl px-4 py-3
                      text-white font-body text-sm outline-none focus:border-[#F5A623]/40 transition-all"
                  >
                    <option value="">Choisir un service</option>
                    {SERVICES_OPT.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="text-white/50 text-sm font-body block mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Décrivez votre projet, vos besoins, votre budget indicatif…"
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white
                      font-body text-sm outline-none transition-all resize-none placeholder:text-white/20
                      ${errors.message
                        ? "border-red-500/50"
                        : "border-white/10 focus:border-[#F5A623]/40"
                      }`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs font-body mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Bouton Submit */}
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-3 bg-[#F5A623]
                    text-[#0D1B2E] py-4 rounded-xl font-body font-bold text-base
                    hover:bg-[#FFB94A] transition-all disabled:opacity-60 disabled:cursor-not-allowed
                    hover:shadow-[0_0_40px_rgba(245,166,35,0.4)]"
                >
                  {sending ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-[#0D1B2E]/30 border-t-[#0D1B2E] rounded-full"
                      />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Envoyer le message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}