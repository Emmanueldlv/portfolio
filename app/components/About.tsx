import Reveal from "./Reveal";
import TechMarquee from "./TechMarquee";

export default function About() {
  return (
    <Reveal
      as="section"
      className="py-16 md:py-24 lg:py-section-gap px-margin-mobile md:px-gutter bg-surface-container-low/40 relative overflow-hidden"
      id="about"
    >
      <div className="max-w-container-max mx-auto text-left">
        <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary mb-8 md:mb-12 text-center lg:text-left">
          PRÉSENTATION &amp; PHILOSOPHIE
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Carte principale - Profil & Objectif */}
          <div className="lg:col-span-2 bento-card p-6 sm:p-10 md:p-16 rounded-xl flex flex-col justify-between min-h-0 lg:min-h-[380px] min-w-0 reveal-from-left delay-100">
            <div>
              <p className="font-sans text-[9px] uppercase font-bold tracking-widest text-text-secondary mb-4">
                LEBOUMA LEGNIMA Emmanuel
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-on-surface leading-tight font-normal">
                Concepteur d&apos;architectures logicielles scalables et d&apos;interfaces haute performance.
              </h2>
            </div>
            <div className="mt-8 space-y-6">
              <div className="h-[1px] w-full bg-border-subtle/80" />
              <p className="text-text-secondary font-sans text-sm md:text-base font-light leading-relaxed text-left sm:text-justify">
                Diplômé en Génie Logiciel à l’IMSA, je transforme des problématiques complexes en produits digitaux fluides, sécurisés et performants. De la modélisation à la mise en production, j&apos;associe rigueur technique et vision produit pour concevoir des applications web taillées pour une croissance durable.
              </p>
            </div>
          </div>

          {/* Technos - Ecosystème préservé */}
          <div className="bento-card p-6 sm:p-8 md:p-10 rounded-xl flex flex-col justify-between min-h-0 lg:min-h-[380px] min-w-0 overflow-hidden reveal-from-right delay-200">
            <div>
              <p className="font-sans text-[9px] uppercase font-bold tracking-widest text-text-secondary mb-6">
                ÉCOSYSTÈME DE TRAVAIL
              </p>
              <h3 className="font-sans text-lg font-bold text-on-surface mb-2">Stack &amp; Outils clés</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed text-left sm:text-justify">
                Sélection rigoureuse des meilleurs frameworks et langages modernes pour garantir vélocité, robustesse et scalabilité.
              </p>
            </div>
            <div className="space-y-6 mt-8 min-w-0">
              <TechMarquee />
              <div className="h-[1px] w-full bg-border-subtle/80" />
            </div>
          </div>

          {/* Architecture & Modélisation */}
          <div className="bento-card p-6 sm:p-8 md:p-10 rounded-xl flex flex-col justify-between min-h-0 lg:min-h-[240px] min-w-0 reveal-from-bottom delay-300">
            <div>
              <span className="material-symbols-outlined text-primary text-3xl mb-4">architecture</span>
              <h3 className="font-sans text-base font-bold text-on-surface mb-2">Conception &amp; Architecture</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed text-left sm:text-justify">
                Maîtrise avancée de la modélisation (Merise, UML) et optimisation des bases de données relationnelles pour poser des bases saines et pérennes.
              </p>
            </div>
            <div className="mt-4">
              <span className="font-serif italic text-2xl text-primary">Structure &amp; Précision</span>
            </div>
          </div>

          {/* Autonomie & Méthode */}
          <div className="bento-card p-6 sm:p-8 md:p-10 rounded-xl flex flex-col justify-between min-h-0 lg:min-h-[240px] min-w-0 reveal-from-top delay-400">
            <div>
              <span className="material-symbols-outlined text-primary text-3xl mb-4">task_alt</span>
              <h3 className="font-sans text-base font-bold text-on-surface mb-2">Exécution End-to-End</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed text-left sm:text-justify">
                Capacité éprouvée à piloter des projets complets du cahier des charges au déploiement, en garantissant un code propre et sécurisé.
              </p>
            </div>
            <div className="mt-4">
              <span className="font-serif italic text-2xl text-on-surface">Rigueur &amp; Impact</span>
            </div>
          </div>

          {/* Discipline & Focus */}
          <div className="bento-card p-6 sm:p-8 md:p-10 rounded-xl flex flex-col justify-between min-h-0 lg:min-h-[240px] min-w-0 reveal-from-bottom-right delay-500">
            <div>
              <span className="material-symbols-outlined text-primary text-3xl mb-4">sports_martial_arts</span>
              <h3 className="font-sans text-base font-bold text-on-surface mb-2">Mindset &amp; Discipline</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed text-left sm:text-justify">
                La pratique des arts martiaux et de la musique forges chez moi un sens aigu du détail, une grande capacité d&apos;adaptation et une recherche constante du dépassement.
              </p>
            </div>
            <div className="mt-4">
              <span className="font-serif italic text-2xl text-on-surface">Focus Résilience</span>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}