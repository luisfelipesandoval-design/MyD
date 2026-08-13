import React from 'react';

export const WelcomeMessage: React.FC = () => {
  return (
    <section id="welcome" className="py-20 sm:py-28 text-center relative px-6 sm:px-12 max-w-5xl mx-auto my-12 border-y border-[#1A1A1A]/15 bg-[#F2F0EB]/40">
      <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#1A1A1A]/50 mb-8">
        — Un Mensaje de los Novios —
      </div>

      <div className="relative max-w-3xl mx-auto">
        <span className="serif text-7xl sm:text-8xl text-[#C4A484] absolute -top-10 left-0 -z-10 opacity-40 select-none">“</span>
        <p className="serif text-2xl sm:text-3xl md:text-4xl text-[#1A1A1A] leading-relaxed italic font-normal px-4">
          Dios nos ha concedido el privilegio de conocernos y amarnos, y hoy con su bendición queremos unir nuestras vidas para siempre. En compañía de nuestra familia los invitamos a ser parte de este día tan especial.
        </p>
        <span className="serif text-7xl sm:text-8xl text-[#C4A484] absolute -bottom-16 right-0 -z-10 opacity-40 select-none">”</span>
      </div>

      <div className="mt-12 flex items-center justify-center gap-3 text-[#1A1A1A]/40">
        <div className="w-10 h-px bg-[#1A1A1A]/20" />
        <span className="serif italic text-base text-[#C4A484]">M &amp; D</span>
        <div className="w-10 h-px bg-[#1A1A1A]/20" />
      </div>
    </section>
  );
};
