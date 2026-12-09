"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects, Project } from "../lib/data";
import Link from "next/link";

function ProjectCard({ project, className }: { project: Project; className: string }) {
  return (
    <Link
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <div className="relative overflow-hidden rounded-lg bg-[#272524] p-2 md:p-3 border border-white/5 mb-5 md:mb-6 transition-all duration-500">
        <div className="absolute inset-2 md:inset-3 border border-white/5 z-20 pointer-events-none" />
        <div className="relative aspect-[16/10] overflow-hidden rounded">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-[#131110]/15 group-hover:bg-[#131110]/0 transition-colors duration-500" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-6 px-1">
        <div className="space-y-2 max-w-lg min-w-0">
          <p className="font-sans text-[9px] font-bold uppercase tracking-widest text-[#a8a29e]">
            {project.category}
          </p>
          <h3 className="font-serif text-2xl md:text-3xl font-normal text-white group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
            {project.title}
            <span className="material-symbols-outlined text-base opacity-70 md:opacity-0 group-hover:opacity-100 transition-opacity">
              open_in_new
            </span>
          </h3>
          {project.description && (
            <p className="text-[#a8a29e] font-sans text-xs md:text-sm font-light leading-relaxed">
              {project.description}
            </p>
          )}
        </div>
        <div className="md:text-right border-l-2 md:border-l-0 md:border-r-2 border-white/10 pl-4 md:pl-0 md:pr-4 py-1 whitespace-nowrap">
          <p className="font-sans text-[8px] font-bold uppercase tracking-widest text-[#a8a29e]">
            {project.statLabel}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight - window.innerHeight;
      if (sectionHeight <= 0) return;

      const progress = Math.min(Math.max(-rect.top / sectionHeight, 0), 1);
      const maxTranslate = track.scrollWidth - window.innerWidth;
      const x = -progress * maxTranslate;

      track.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="relative w-full bg-[#131110]" id="projects">
      {/* Version mobile : pile verticale fluide */}
      <div className="md:hidden py-16 px-margin-mobile text-[#f4f3ee] space-y-10">
        <div className="space-y-4 text-left">
          <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#a8a29e]">
            PROJETS SÉLECTIONNÉS &amp; RÉSULTATS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight [&_em]:italic [&_em]:text-[#a8a29e]">
            Des architectures conçues pour <em>convertir</em>.
          </h2>
          <p className="text-[#a8a29e] font-sans text-sm font-light leading-relaxed">
            Découvrez comment j&apos;aide mes clients à transformer des défis techniques en performances
            commerciales mesurables.
          </p>
        </div>

        <div className="space-y-10">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              className="block w-full group cursor-pointer text-left"
            />
          ))}
        </div>
      </div>

      {/* Version tablette / desktop : défilement horizontal sticky */}
      <div ref={sectionRef} className="hidden md:block relative w-full h-[450vh]">
        <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden text-[#f4f3ee]">
          <div
            ref={trackRef}
            className="flex gap-24 items-center px-32 w-max will-change-transform"
          >
            <div className="w-[480px] shrink-0 space-y-6 text-left pr-8">
              <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#a8a29e]">
                PROJETS SÉLECTIONNÉS &amp; RÉSULTATS
              </p>
              <h2 className="font-serif text-5xl md:text-6xl text-white font-normal leading-tight [&_em]:italic [&_em]:text-[#a8a29e]">
                Des architectures conçues pour <em>convertir</em>.
              </h2>
              <p className="text-[#a8a29e] font-sans text-sm font-light leading-relaxed">
                Découvrez comment j&apos;aide mes clients à transformer des défis techniques en performances
                commerciales mesurables.
              </p>
              <div className="flex items-center gap-2 text-white/50 text-[10px] font-bold uppercase tracking-wider pt-2">
                <span className="material-symbols-outlined animate-bounce text-sm">arrow_downward</span>
                <span>Défilez vers le bas pour explorer</span>
              </div>
            </div>

            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                className="block w-[580px] lg:w-[680px] shrink-0 group cursor-pointer text-left"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}