import React from 'react';
import { Music, Play, Pause } from 'lucide-react';

interface HeroProps {
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ isPlayingAudio, onToggleAudio }) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-between text-center pt-28 pb-16 px-4 sm:px-8 relative overflow-hidden">
      {/* Outer Editorial Border Frame */}
      <div className="absolute inset-4 sm:inset-8 border border-[#1A1A1A]/15 pointer-events-none" />

      {/* Top Editorial Dispatch Badge */}
      <div className="mt-4">
        <span className="sans text-[10px] uppercase font-extrabold bg-[#1A1A1A] text-[#F9F8F6] px-3.5 py-1 tracking-[0.2em] inline-block shadow-2xs">
          Nuestra Boda — 2026
        </span>
      </div>

      {/* Main Editorial Hero Headline */}
      <div className="my-auto py-8 max-w-4xl mx-auto space-y-6">
        <h1 className="serif text-5xl sm:text-7xl lg:text-[105px] leading-[0.85] tracking-tighter-custom text-[#1A1A1A] font-normal">
          Mario <br className="hidden sm:inline" />
          <span className="italic font-normal text-[#C4A484]">&amp;</span> Danitza
        </h1>

        <div className="flex items-center justify-center gap-4 pt-2">
          <div className="w-12 h-px bg-[#1A1A1A]/30" />
          <p className="sans text-xs sm:text-sm text-[#1A1A1A]/70 uppercase tracking-[0.25em] font-bold">
            05 . 09 . 2026 — CDMX
          </p>
          <div className="w-12 h-px bg-[#1A1A1A]/30" />
        </div>

        {/* Decorative Monogram Box (Fig 01) */}
        <div className="w-48 sm:w-64 h-48 sm:h-64 mx-auto my-8 bg-[#E2E0D9]/50 border border-[#1A1A1A]/20 p-4 relative group transition-all duration-500 hover:border-[#1A1A1A]/50">
          <svg
            className="w-full h-full stroke-[#1A1A1A] stroke-[0.7] opacity-85 group-hover:scale-105 transition-transform duration-500"
            fill="none"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="100" cy="100" r="95" strokeWidth="0.5" />
            <path d="M60 140V60L85 100L110 60V140" strokeLinejoin="round" />
            <path
              d="M140 140V60C140 60 160 60 160 80C160 100 140 100 140 100C140 100 170 100 170 140H140Z"
              strokeLinejoin="round"
            />
            <path d="M85 110C90 120 110 120 115 110" />
          </svg>
          <span className="absolute bottom-2 left-2.5 sans text-[8px] uppercase font-bold tracking-[0.2em] text-[#1A1A1A]/50">
            Fig 01. Monograma Oficial
          </span>
        </div>

        {/* Audio Toggle Button */}
        <div>
          <button
            onClick={onToggleAudio}
            className="inline-flex items-center gap-3 text-[#1A1A1A] transition-all duration-300 text-xs uppercase tracking-[0.2em] font-bold group cursor-pointer border border-[#1A1A1A] px-7 py-3.5 bg-[#F9F8F6] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] shadow-xs"
          >
            {isPlayingAudio ? (
              <Pause className="w-4 h-4 text-[#C4A484]" />
            ) : (
              <Music className="w-4 h-4 text-[#1A1A1A] group-hover:text-[#C4A484] transition-colors" />
            )}
            <span>{isPlayingAudio ? 'Pausar Canción' : 'Escuchar Nuestra Canción ♪'}</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#welcome"
        className="text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors flex flex-col items-center gap-1 mb-2"
      >
        <span className="sans text-[9px] uppercase font-bold tracking-[0.2em]">Desplazar</span>
        <span className="material-symbols-outlined text-base animate-bounce">expand_more</span>
      </a>
    </section>
  );
};
