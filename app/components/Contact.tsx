"use client";

import { useState, FormEvent } from "react";
import Reveal from "./Reveal";
import Link from "next/link";

const dialCodes = [
  { flag: "🇨🇮", code: "+225" },
  { flag: "🇧🇫", code: "+226" },
  { flag: "🇸🇳", code: "+221" },
  { flag: "🇲🇱", code: "+223" },
  { flag: "🇬🇳", code: "+224" },
  { flag: "🇹🇬", code: "+228" },
  { flag: "🇧🇯", code: "+229" },
  { flag: "🇳🇪", code: "+227" },
  { flag: "🇨🇲", code: "+237" },
  { flag: "🇬🇦", code: "+241" },
  { flag: "🇨🇬", code: "+242" },
  { flag: "🇨🇩", code: "+243" },
  { flag: "🇲🇦", code: "+212" },
  { flag: "🇩🇿", code: "+213" },
  { flag: "🇹🇳", code: "+216" },
  { flag: "🇫🇷", code: "+33" },
  { flag: "🇧🇪", code: "+32" },
  { flag: "🇨🇭", code: "+41" },
  { flag: "🇨🇦", code: "+1" },
  { flag: "🇺🇸", code: "+1" },
  { flag: "🇬🇧", code: "+44" },
  { flag: "🇩🇪", code: "+49" },
];

const goals = [
  "Lancement d'un produit IA",
  "Optimisation de conversion / UX",
  "Conseil stratégique & Développement",
  "Dimensionnement d'infrastructure Fullstack",
  "Partenariat stratégique",
  "Autre challenge passionnant",
];

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      // Remplace par ton endpoint / route API Next.js (ex: /api/contact)
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setSent(true);
      e.currentTarget.reset();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Reveal as="section" className="py-section-gap px-margin-mobile md:px-gutter bg-surface relative overflow-hidden" id="contact">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 w-full text-left">
        <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
          <div className="space-y-4">
            <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary">
              COLLABORONS ENSEMBLE
            </p>
            <h2 className="reveal-title font-serif text-4xl sm:text-5xl text-on-surface font-normal leading-tight [&_em]:italic [&_em]:text-primary">
              Bâtissons votre <em>prochain produit</em>.
            </h2>
          </div>
          <p className="reveal-text text-text-secondary font-sans text-sm md:text-base font-light leading-relaxed max-w-md">
            Afin de garantir un niveau d&apos;engagement maximal, je n&apos;accompagne que 2 nouveaux projets par
            trimestre. Discutons de votre feuille de route stratégique.
          </p>

          <div className="reveal-action space-y-6 pt-4 border-t border-border-subtle/80 max-w-sm">
            <Link className="flex items-center gap-5 group" href="mailto:yacoubahjunior76@gmail.com">
              <div className="w-11 h-11 rounded border border-border-subtle flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
                <span className="material-symbols-outlined text-sm">mail</span>
              </div>
              <div>
                <p className="font-sans text-[8px] font-bold text-text-secondary tracking-wider uppercase">
                  EMAIL PROFESSIONNEL
                </p>
                <p className="font-sans text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                  yacoubahjunior76@gmail.com
                </p>
              </div>
            </Link>
            <Link
              className="flex items-center gap-5 group"
              href="https://wa.me/24174031774"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-11 h-11 rounded border border-border-subtle flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white group-hover:border-[#25D366] transition-all duration-300">
                <span className="material-symbols-outlined text-sm">chat</span>
              </div>
              <div>
                <p className="font-sans text-[8px] font-bold text-text-secondary tracking-wider uppercase">
                  WHATSAPP PRIORITAIRE
                </p>
                <p className="font-sans text-sm font-semibold text-on-surface group-hover:text-[#25D366] transition-colors">
                  +241 74 03 17 74
                </p>
              </div>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-10 md:p-14 rounded-lg border border-border-subtle shadow-sm reveal-item delay-200">
          <form className="space-y-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary">
                  Votre Nom ou Entreprise
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  type="text"
                  placeholder="Ex: SpaceX"
                  className="w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary">
                  Email de contact
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  placeholder="john@company.com"
                  className="w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-phone" className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary">
                Numéro de téléphone
              </label>
              <div className="flex items-end gap-3">
                <div className="relative shrink-0">
                  <select
                    id="contact-dial"
                    name="dialCode"
                    aria-label="Indicatif pays"
                    className="bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 pr-7 text-sm transition-all outline-none appearance-none cursor-pointer"
                  >
                    {dialCodes.map((d, i) => (
                      <option key={`${d.code}-${i}`} value={d.code}>
                        {d.flag} {d.code}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none text-text-secondary">
                    <span className="material-symbols-outlined text-lg">expand_more</span>
                  </div>
                </div>
                <input
                  id="contact-phone"
                  name="phone"
                  required
                  type="tel"
                  placeholder="07 00 00 00 00"
                  className="flex-1 bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-goal" className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary">
                Objectif principal
              </label>
              <div className="relative">
                <select
                  id="contact-goal"
                  name="goal"
                  className="w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none appearance-none cursor-pointer pr-8"
                >
                  {goals.map((goal) => (
                    <option key={goal}>{goal}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none text-text-secondary">
                  <span className="material-symbols-outlined text-lg">expand_more</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-description" className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary">
                Description du projet &amp; impact attendu
              </label>
              <textarea
                id="contact-description"
                name="description"
                required
                rows={4}
                placeholder="Expliquez brièvement comment je peux vous aider à atteindre vos objectifs..."
                className="w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-on-surface text-background py-5 rounded text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-all shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Envoi en cours..." : sent ? "Demande envoyée ✓" : "Envoyer la demande d'audit"}
            </button>
          </form>

          <p className="mt-8 text-center text-text-secondary font-sans text-[9px] font-semibold tracking-wide uppercase">
            RÉPONSE GARANTIE SOUS 24 HEURES · DÉBUT IMMÉDIAT EN CAS D&apos;ACCORD
          </p>
        </div>
      </div>
    </Reveal>
  );
}