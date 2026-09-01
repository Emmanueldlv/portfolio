"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function PromoModal() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-[#1c1917]/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-md w-full">
        <button
          onClick={() => setOpen(false)}
          aria-label="Fermer"
          className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-[#fbfbf9] text-on-surface shadow-lg flex items-center justify-center hover:bg-white transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
        <Link href="https://vibecodeday.aquidev.com" className="block rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          <Image
            src="/uploads/vibecode-day.png"
            alt="VibeCode Day"
            width={500}
            height={600}
            className="w-full h-auto object-cover"
          />
        </Link>
      </div>
    </div>
  );
}