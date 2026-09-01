import Link from "next/link";
import { socialLinks } from "../lib/data";

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      {socialLinks.map((social) => (
        <Link
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          title={`Découvrir sur ${social.name.toLowerCase()}`}
          className={`w-11 h-11 rounded border border-border-subtle flex items-center justify-center text-on-surface transition-all duration-300 shadow-sm ${social.hoverBg} ${social.hoverText}`}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d={social.path} />
          </svg>
        </Link>
      ))}
    </div>
  );
}