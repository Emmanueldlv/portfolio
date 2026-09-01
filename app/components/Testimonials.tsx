"use client";

import Image from "next/image";
import { useState } from "react";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Ce que j'apprécie le plus chez lui, c'est son désir permanent de progresser. Il ne se contente jamais de ses acquis et travaille chaque jour à devenir la meilleure version de lui-même.",
    name: "Laura Yoro",
    role: "Fondatrice @ THE IT FOUNDATION",
    avatar: "/uploads/laura-yoro.jpg",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <Reveal as="section" className="py-24 bg-background border-b border-border-subtle/50">
      <div className="max-w-4xl mx-auto px-margin-mobile text-center space-y-8 relative">
        <div className="flex justify-center">
          <span className="material-symbols-outlined text-primary text-5xl opacity-40 font-light">
            format_quote
          </span>
        </div>

        <div className="min-h-[160px] flex items-center justify-center">
          <p className="font-serif text-2xl md:text-3.5xl italic text-on-surface font-light leading-relaxed max-w-3xl mx-auto transition-all duration-350">
            &quot;{current.quote}&quot;
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 max-w-2xl mx-auto border-t border-border-subtle/60 gap-6">
          <button
            onClick={prev}
            aria-label="Témoignage précédent"
            className="hidden sm:flex w-10 h-10 rounded-full border border-border-subtle/80 items-center justify-center text-text-secondary hover:text-on-surface hover:border-on-surface hover:bg-surface-muted transition-all duration-300 cursor-pointer shrink-0 order-2 sm:order-1"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
          </button>

          <div className="flex items-center gap-4 order-1 sm:order-2">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-border-subtle p-0.5 bg-white shrink-0 relative">
              <Image src={current.avatar} alt={current.name} fill className="object-cover rounded-full" />
            </div>
            <div className="text-left">
              <p className="font-sans text-sm font-bold text-on-surface">{current.name}</p>
              <p className="font-sans text-[10px] font-semibold text-text-secondary uppercase tracking-wider">
                {current.role}
              </p>
            </div>
          </div>

          <button
            onClick={next}
            aria-label="Témoignage suivant"
            className="hidden sm:flex w-10 h-10 rounded-full border border-border-subtle/80 items-center justify-center text-text-secondary hover:text-on-surface hover:border-on-surface hover:bg-surface-muted transition-all duration-300 cursor-pointer shrink-0 order-3"
          >
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>

        <div className="flex justify-center gap-2 pt-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Aller au témoignage ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === index ? "w-6 bg-primary" : "w-1.5 bg-border-subtle hover:bg-text-secondary"
              }`}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}