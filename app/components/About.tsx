import Reveal from "./Reveal";
import TechMarquee from "./TechMarquee";

export default function About() {
  return (
    <Reveal
      as="section"
      className="py-section-gap px-margin-mobile md:px-gutter bg-surface-container-low/40 relative overflow-hidden"
      id="about"
    >
      <div className="max-w-container-max mx-auto text-left">
        <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary mb-12 text-center lg:text-left">
          PRÉSENTATION &amp; PHILOSOPHIE
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Carte principale - Profil & Objectif */}
          <div className="lg:col-span-2 bento-card p-10 md:p-16 rounded-xl flex flex-col justify-between min-h-[380px] reveal-from-left delay-100">
            <div>
              <p className="font-sans text-[9px] uppercase font-bold tracking-widest text-text-secondary mb-4">
                NGOUNGOULOU YACOUBAH FABRICE JUNIOR
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-on-surface leading-tight font-normal">
                Développeur Full Stack passionné par les architectures logicielles fiables.
              </h2>
            </div>
            <div className="mt-8 space-y-6">
              <div className="h-[1px] w-full bg-border-subtle/80" />
              <p className="text-text-secondary font-sans text-sm md:text-base font-light leading-relaxed">
                Récemment diplômé en Génie Logiciel à l’Institut de Management et Sciences Appliquées (IMSA), 
                j&apos;aborde le développement avec une vision globale : de l&apos;analyse du besoin métier 
                jusqu&apos;à la livraison finale. D&apos;un naturel autonome et méthodique, je recherche 
                aujourd&apos;hui un stage professionnel pour mettre mon esprit d&apos;analyse et ma capacité 
                d&apos;adaptation au service d&apos;une équipe technique exigeante.
              </p>
            </div>
          </div>

          {/* Technos - Ecosystème préservé */}
          <div className="bento-card p-10 rounded-xl flex flex-col justify-between min-h-[380px] reveal-from-right delay-200">
            <div>
              <p className="font-sans text-[9px] uppercase font-bold tracking-widest text-text-secondary mb-6">
                ÉCOSYSTÈME DE TRAVAIL
              </p>
              <h3 className="font-sans text-lg font-bold text-on-surface mb-2">Technologies clés</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed">
                Sélection de frameworks et langages maîtrisés au quotidien pour garantir vélocité et scalabilité.
              </p>
            </div>
            <div className="space-y-6 mt-8">
              <TechMarquee />
              <div className="h-[1px] w-full bg-border-subtle/80" />
            </div>
          </div>

          {/* Architecture & Modélisation */}
          <div className="bento-card p-10 rounded-xl flex flex-col justify-between min-h-[240px] reveal-from-bottom delay-300">
            <div>
              <span className="material-symbols-outlined text-primary text-3xl mb-4">architecture</span>
              <h3 className="font-sans text-base font-bold text-on-surface mb-2">Vision Globale</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed">
                Maîtrise de la modélisation (Merise, UML) et de la conception de bases de données relationnelles 
                pour structurer des solutions solides dès la racine.
              </p>
            </div>
            <div className="mt-4">
              <span className="font-serif italic text-2xl text-primary">Analyse &amp; Conception</span>
            </div>
          </div>

          {/* Autonomie & Méthode */}
          <div className="bento-card p-10 rounded-xl flex flex-col justify-between min-h-[240px] reveal-from-top delay-400">
            <div>
              <span className="material-symbols-outlined text-primary text-3xl mb-4">task_alt</span>
              <h3 className="font-sans text-base font-bold text-on-surface mb-2">Autonomie &amp; Méthode</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed">
                Habitué à livrer des projets complets de bout en bout (comme pour Gabon Télécom), 
                j&apos;assure un cycle de développement rigoureux et sécurisé.
              </p>
            </div>
            <div className="mt-4">
              <span className="font-serif italic text-2xl text-on-surface">Rigueur technique</span>
            </div>
          </div>

          {/* Loisirs & Soft Skills */}
          <div className="bento-card p-10 rounded-xl flex flex-col justify-between min-h-[240px] reveal-from-bottom-right delay-500">
            <div>
              <span className="material-symbols-outlined text-primary text-3xl mb-4">sports_martial_arts</span>
              <h3 className="font-sans text-base font-bold text-on-surface mb-2">Équilibre &amp; Focus</h3>
              <p className="font-sans text-xs text-text-secondary font-light leading-relaxed">
                La pratique de la boxe chinoise et de la musique m&apos;inculquent une discipline et un sens 
                du rythme qui se reflètent directement dans ma gestion de projets personnels.
              </p>
            </div>
            <div className="mt-4">
              <span className="font-serif italic text-2xl text-on-surface">Discipline &amp; Passion</span>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}