"use client";

import Link from "next/link";
import Reveal from "./Reveal";

const educationHistory = [
  {
    id: "imsa",
    degree: "Licence en Génie Logiciel & Administration des Systèmes d’Information",
    school: "Institut de Management et Sciences Appliquées (IMSA)",
    period: "NOV. 2023 – PRÉSENT",
    status: "En cours",
    description:
      "Conception et développement d'architectures applicatives modernes, gestion de bases de données relationnelles, administration systèmes & réseaux et ingénierie logicielle.",
    highlights: ["Angular / Next.js", "Spring Boot", "Bases de données", "Systèmes & Réseaux"],
  },
  {
    id: "baoumar",
    degree: "Baccalauréat Scientifique — Série D",
    school: "Lycée  THURIAF BANTSANTSA",
    period: "OCT. 2022 – JUIN 2023",
    status: "Obtenu",
    description:
      "Formation scientifique axée sur l'analyse rigoureuse, la résolution de problèmes complexes, les mathématiques appliquées et les sciences expérimentales.",
    highlights: ["Mathématiques", "Physique-Chimie", "SVT", "Méthodologie Scientifique"],
  },
];

function handleDownload() {
  // Le chemin commence directement après le dossier "public"
  const filePath = encodeURI("/Cv LEBOUMA LEGNIMA Emmanuel.pdf");

  const link = document.createElement("a");
  link.href = filePath;

  // Le nom sous lequel le recruteur verra le fichier téléchargé
  link.setAttribute("download", "Cv LEBOUMA LEGNIMA Emmanuel.pdf");

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function InfoBlock() {
  return (
    <div className="space-y-6">
      <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary">
        PARCOURS ACADÉMIQUE & DIPLÔMES
      </p>
      <h2 className="reveal-title font-serif text-3xl sm:text-4xl lg:text-5xl text-on-surface font-normal leading-tight [&_em]:italic [&_em]:text-primary">
        Fondations scientifiques, <em>expertise logicielle</em>.
      </h2>
      <p className="reveal-text text-text-secondary font-sans text-sm md:text-base font-light leading-relaxed max-w-xl">
        Mon cursus allie la rigueur du raisonnement scientifique à la maîtrise pratique de l&apos;ingénierie logicielle et des systèmes d&apos;information pour concevoir des solutions robustes et évolutives.
      </p>
    </div>
  );
}

function EducationCard({ item }: { item: typeof educationHistory[number] }) {
  return (
    <div className="p-5 sm:p-6 md:p-8 rounded-lg bg-white/60 border border-border-subtle/80 backdrop-blur-sm space-y-4 hover:border-primary/40 transition-all duration-300 shadow-sm min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle/50 pb-4">
        <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
          {item.period}
        </span>
        <span className="font-sans text-[10px] font-medium text-text-secondary uppercase tracking-wider">
          {item.status}
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="font-serif text-xl md:text-2xl text-on-surface font-normal leading-snug break-words">
          {item.degree}
        </h3>
        <p className="font-sans text-xs font-semibold text-text-secondary uppercase tracking-wider">
          {item.school}
        </p>
      </div>

      <p className="font-sans text-sm text-text-secondary font-light leading-relaxed">
        {item.description}
      </p>

      <div className="flex flex-wrap gap-2 pt-2">
        {item.highlights.map((tech) => (
          <span
            key={tech}
            className="font-sans text-[10px] font-medium bg-[#e5e2da]/40 text-on-surface px-2.5 py-1 rounded"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function CtaButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-4">
      <button
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider rounded text-xs transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
        onClick={handleDownload}
      >
        <span className="material-symbols-outlined text-base">download</span>
        Télécharger mon CV
      </button>
    </div>
  );
}

export default function Content() {
  return (
    <Reveal
      as="section"
      className="py-16 md:py-24 lg:py-section-gap px-margin-mobile md:px-gutter bg-[#f7f6f0]/40 relative overflow-hidden"
      id="education"
    >
      <div className="max-w-container-max mx-auto text-left">
        <div className="grid grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-start">
          {/* Colonne gauche : Titre et description */}
          <div className="col-span-12 lg:col-span-5 space-y-6 lg:space-y-8 lg:sticky lg:top-28 min-w-0">
            <InfoBlock />
            <div className="hidden lg:block">
              <CtaButtons />
            </div>
          </div>

          {/* Colonne droite : Liste des diplômes */}
          <div className="col-span-12 lg:col-span-7 space-y-6 min-w-0">
            {educationHistory.map((item) => (
              <EducationCard key={item.id} item={item} />
            ))}
            <div className="block lg:hidden">
              <CtaButtons />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}