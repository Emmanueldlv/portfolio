import Image from "next/image";
import AnchorLink from "./AnchorLink";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <Reveal
      as="section"
      className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center designer-grid paper-texture px-margin-mobile md:px-gutter overflow-hidden py-10 md:py-16"
    >
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10 w-full">
        <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left min-w-0">

          <h1 className="font-sans text-3xl sm:text-5xl md:text-6xl font-extrabold text-on-surface leading-[1.1] tracking-tight reveal-from-left delay-100 [&_em]:font-serif [&_em]:italic [&_em]:font-normal [&_em]:text-primary">
            Je bâtis des <em>applications web d&apos;élite</em> pour accélérer votre <em>croissance</em>.
          </h1>

          <p className="text-text-secondary max-w-xl font-sans text-sm sm:text-base md:text-lg leading-relaxed font-light text-left sm:text-justify reveal-from-left delay-200">
            Je m&apos;appelle <strong className="font-bold text-on-surface">LEBOUMA LEGNIMA Emmanuel</strong>, <strong className="font-bold text-on-surface">Développeur Fullstack, Designer &amp; Administrateur Systèmes</strong>. De la conception visuelle à l&apos;architecture technique, je bâtis des solutions web sur mesure, esthétiques et sécurisées pour captiver vos utilisateurs et accélérer votre croissance.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 reveal-from-bottom delay-300">
            <AnchorLink
              className="px-6 sm:px-7 py-3.5 sm:py-4 bg-on-surface text-background text-xs font-bold uppercase tracking-wider rounded hover:bg-primary hover:text-white transition-all shadow-md shadow-on-surface/5 text-center"
              href="#contact"
            >
              Démarrer un projet
            </AnchorLink>

            <AnchorLink
              className="px-6 sm:px-7 py-3.5 sm:py-4 border border-on-surface/30 text-on-surface text-xs font-bold uppercase tracking-wider rounded hover:bg-surface-muted transition-all text-center"
              href="#projects"
            >
              Consulter mes réalisations
            </AnchorLink>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex justify-center items-center min-w-0">
          <div className="relative w-full max-w-[420px] aspect-[4/5] bg-surface rounded-lg p-3 border border-border-subtle shadow-lg reveal-from-right delay-200">
            <div className="absolute inset-4 border border-border-subtle/40 rounded z-30 pointer-events-none" />
            <Image
              src="/profil-emmanuel.jpg"
              alt="Portrait"
              fill
              className="object-cover object-[50%_82%] rounded grayscale-0 contrast-100 lg:grayscale lg:contrast-115 lg:hover:grayscale-0 transition-all duration-1000 ease-out"
            />

            <div className="absolute -top-3 right-3 sm:right-8 bg-background border border-border-subtle px-3 py-1.5 rounded shadow-sm z-30">
              <span className="font-sans text-[9px] uppercase tracking-widest font-bold text-on-surface">
                Développeur fullstack
              </span>
            </div>

            <div className="absolute bottom-14 sm:bottom-12 left-2 sm:-left-6 bg-background border border-border-subtle px-3 py-1.5 rounded shadow-sm z-30">
              <span className="font-sans text-[9px] uppercase tracking-widest font-bold text-on-surface">
                Architectures Web
              </span>
            </div>

            <div className="absolute -bottom-4 right-2 sm:right-6 bg-on-surface text-background p-3 sm:p-4 rounded border border-on-surface shadow-xl z-30 flex items-center gap-3 sm:gap-4 max-w-[calc(100%-1rem)]">
              <div className="text-left">
                <p className="text-[8px] uppercase tracking-widest opacity-60 font-bold">PRODUIT &amp; CODE</p>
                <p className="font-serif text-2xl font-bold mt-0.5">100%</p>
              </div>
              <div className="w-[1px] h-7 bg-background/20" />
              <p className="font-sans text-[9px] uppercase tracking-wider leading-tight text-left font-semibold text-background/80">
                Sur-mesure &amp; Orienté conversion
              </p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}