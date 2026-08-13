import React from 'react';

export const OurStory: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 relative px-6 sm:px-12 max-w-5xl mx-auto" id="our-story">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-14 items-center">
        {/* Left: Framed Editorial Illustration */}
        <div className="md:col-span-5 order-2 md:order-1 flex flex-col items-center">
          <div className="w-full bg-[#F2F0EB] border border-[#1A1A1A]/15 p-8 relative shadow-2xs group">
            <svg
              className="w-48 sm:w-56 h-auto mx-auto stroke-[#1A1A1A] stroke-[0.7] group-hover:scale-105 transition-transform duration-500 opacity-85"
              fill="none"
              viewBox="0 0 200 300"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M100 280C100 280 110 200 100 150C90 100 100 80 100 80" />
              <path d="M100 220C120 200 140 210 140 210C140 210 120 230 100 220Z" />
              <path d="M100 180C80 160 60 170 60 170C60 170 80 190 100 180Z" />
              <path d="M100 80C70 80 70 50 100 40C130 50 130 80 100 80Z" />
              <path d="M80 60C80 40 100 30 100 30C100 30 120 40 120 60" />
              <path d="M90 70C90 55 100 50 100 50C100 50 110 55 110 70" />
            </svg>
            <div className="mt-4 pt-3 border-t border-[#1A1A1A]/10 flex justify-between items-center sans text-[8px] uppercase font-bold tracking-[0.2em] text-[#1A1A1A]/50">
              <span>Fig 02. La Rosa</span>
              <span>Edición 2026</span>
            </div>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="md:col-span-7 order-1 md:order-2 text-center md:text-left space-y-4">
          <div className="sans text-[10px] uppercase font-extrabold tracking-[0.2em] text-[#C4A484] flex items-center justify-center md:justify-start gap-2">
            <span>01</span>
            <div className="w-6 h-px bg-[#C4A484]" />
            <span>Capítulo Especial</span>
          </div>

          <h2 className="serif text-4xl sm:text-5xl text-[#1A1A1A] font-normal tracking-tighter-custom">
            Nuestra Historia
          </h2>

          <div className="space-y-4 text-[#1A1A1A]/80 font-normal leading-relaxed text-base sm:text-lg pt-2">
            <p>
              Comenzó como una coincidencia y se transformó en nuestra aventura favorita. A través de los años, hemos construido un refugio el uno en el otro, compartiendo risas, sueños y silencios cómodos.
            </p>
            <p className="border-l-2 border-[#C4A484] pl-4 italic text-[#1A1A1A]/90 text-sm sm:text-base py-1">
              "Hoy, estamos emocionados de dar el siguiente paso y comenzar este nuevo capítulo rodeados de las personas que más amamos."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
