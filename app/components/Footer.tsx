import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border-subtle/50 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto gap-4 md:gap-8">
        <div className="relative h-12 md:h-16 w-24 md:w-32 flex-shrink-0">
          <Image
            src="/logo-lled-clean.png"
            alt="Logo LLED"
            fill
            className="object-contain object-center md:object-left"
            priority
          />
        </div>

        <p className="font-sans text-[9px] font-semibold text-text-secondary tracking-wide uppercase opacity-75 text-center md:text-right">
          © {new Date().getFullYear()} - Tous droits réservés - LLED_DEV.
        </p>
      </div>
    </footer>
  );
}