import Image from "next/image";
import AnchorLink from "./AnchorLink";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border-subtle/60 transition-all duration-300">
            <nav className="flex justify-between items-center w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto h-20">
                
                <div className="relative h-10 sm:h-11 md:h-12 w-20 sm:w-24 md:w-28 flex-shrink-0">
                    <Image
                        src="/logo-lled-clean.png"
                        alt="Logo LLED"
                        fill
                        className="object-contain object-left"
                        priority
                    />
                </div>

                <div className="hidden md:flex items-center gap-10 font-sans text-sm font-medium tracking-wide">
                    <AnchorLink className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#about">
                        Bio
                    </AnchorLink>
                    <AnchorLink className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#projects">
                        Réalisations
                    </AnchorLink>
                    
                    {/* <AnchorLink className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#conten">
                        Formations
                    </AnchorLink> */}

                    <AnchorLink className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#contact">
                        Contact
                    </AnchorLink>
                </div>

                <AnchorLink
                    className="px-3.5 py-2 sm:px-5 sm:py-2.5 bg-on-surface text-background text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded hover:bg-primary hover:text-white transition-all shadow-sm duration-300 flex-shrink-0 whitespace-nowrap"
                    href="#contact"
                >
                    Démarrer un projet
                </AnchorLink>
            </nav>
        </header>
    );
}