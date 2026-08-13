import React from 'react';
import { Church, Heart, Wine, UtensilsCrossed, PartyPopper, Moon } from 'lucide-react';

export const Itinerary: React.FC = () => {
  const events = [
    {
      title: 'Ceremonia Religiosa',
      time: '16:00 HRS',
      icon: Church,
      align: 'left', // Content on left, node in center
    },
    {
      title: 'Ceremonia Civil',
      time: '17:45 HRS',
      icon: Heart,
      align: 'right', // Content on right, node in center
    },
    {
      title: 'Pre-cóctel',
      time: '18:00 HRS',
      icon: Wine,
      align: 'left',
    },
    {
      title: 'Cena',
      time: '19:00 HRS',
      icon: UtensilsCrossed,
      align: 'right',
    },
    {
      title: 'Inicio de la fiesta',
      time: '20:30 HRS',
      icon: PartyPopper,
      align: 'left',
    },
    {
      title: 'Fin de la fiesta',
      time: '01:45 HRS',
      icon: Moon,
      align: 'right',
    },
  ];

  return (
    <section className="py-16 sm:py-24 px-6 sm:px-12" id="itinerary">
      <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
        <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#C4A484] mb-3">
          — Programa del Evento —
        </div>
        <h2 className="serif text-4xl sm:text-5xl text-[#1A1A1A] font-normal tracking-tighter-custom">
          Itinerario
        </h2>
      </div>

      <div className="max-w-2xl mx-auto relative px-2">
        {/* Vertical Center Timeline Line */}
        <div className="absolute left-1/2 top-4 bottom-4 w-px bg-[#1A1A1A]/20 -translate-x-1/2" />

        <div className="space-y-12 sm:space-y-16">
          {events.map((event, index) => {
            const IconComponent = event.icon;
            const isLeft = event.align === 'left';
            const numStr = String(index + 1).padStart(2, '0');

            return (
              <div key={index} className="relative flex items-center justify-between w-full group">
                {/* Left side content */}
                <div className={`w-5/12 ${isLeft ? 'text-right pr-4 sm:pr-8' : 'pr-4 sm:pr-8 opacity-0 pointer-events-none'}`}>
                  {isLeft && (
                    <div className="space-y-1">
                      <span className="sans text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#C4A484] block">
                        {numStr} — {event.time}
                      </span>
                      <h4 className="serif text-xl sm:text-2xl text-[#1A1A1A] font-normal leading-tight">
                        {event.title}
                      </h4>
                    </div>
                  )}
                </div>

                {/* Center Node */}
                <div className="absolute left-1/2 -translate-x-1/2 w-11 h-11 sm:w-12 sm:h-12 bg-[#F9F8F6] border border-[#1A1A1A] rounded-none flex items-center justify-center z-10 shadow-2xs group-hover:bg-[#1A1A1A] group-hover:text-[#F9F8F6] transition-all duration-300">
                  <IconComponent className="w-5 h-5 text-[#1A1A1A] group-hover:text-[#F9F8F6] transition-colors" />
                </div>

                {/* Right side content */}
                <div className={`w-5/12 ${!isLeft ? 'text-left pl-4 sm:pl-8' : 'pl-4 sm:pl-8 opacity-0 pointer-events-none'}`}>
                  {!isLeft && (
                    <div className="space-y-1">
                      <span className="sans text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#C4A484] block">
                        {numStr} — {event.time}
                      </span>
                      <h4 className="serif text-xl sm:text-2xl text-[#1A1A1A] font-normal leading-tight">
                        {event.title}
                      </h4>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
