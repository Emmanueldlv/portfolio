import Image from "next/image";
import { techStack } from "../lib/data";

export default function TechMarquee() {
  const doubled = [...techStack, ...techStack];

  return (
    <div className="relative w-full overflow-hidden py-2">
      <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

      <div className="animate-marquee flex gap-5">
        {doubled.map((tech, i) => (
          <div
            key={`${tech.name}-${i}`}
            title={tech.name}
            className="w-12 h-12 bg-white rounded border border-border-subtle flex items-center justify-center group relative hover:border-primary transition-all duration-300 shadow-sm shrink-0"
          >
            <div className="w-7 h-7 flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
              <Image
                src={`https://skillicons.dev/icons?i=${tech.icon}`}
                alt={tech.name}
                width={28}
                height={28}
                className="w-full h-full object-contain"
                loading="lazy"
                unoptimized
              />
            </div>
            <div className="absolute -bottom-8 bg-on-surface text-background text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-40">
              {tech.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}