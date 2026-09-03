import Image from "next/image";
import Link from "next/link";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border-subtle/60 transition-all duration-300">
            <nav className="flex justify-between items-center w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto h-20">
                
                {/* C'est ici que l'on grossit le conteneur ! */}
                {/* Passage de h-12/h-14 à h-16/h-20 et augmentation de la largeur */}
                <div className="relative h-40 md:h-20 w-56 md:w-72 flex-shrink-0">
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        fill
                        className="object-contain object-left"
                        priority
                    />
                </div>

                <div className="hidden md:flex items-center gap-10 font-sans text-sm font-medium tracking-wide">
                    <Link className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#about">
                        Bio
                    </Link>
                    <Link className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#projects">
                        Réalisations
                    </Link>
                    
                    {/* <Link className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#conten">
                        Formations
                    </Link> */}

                    <Link className="text-text-secondary hover:text-primary hover-underline transition-colors" href="#contact">
                        Contact
                    </Link>
                </div>

                <Link
                    className="px-5 py-2.5 bg-on-surface text-background text-xs font-semibold uppercase tracking-wider rounded hover:bg-primary hover:text-white transition-all shadow-sm duration-300 flex-shrink-0"
                    href="#contact"
                >
                    Démarrer un projet
                </Link>
            </nav>
        </header>
    );
}