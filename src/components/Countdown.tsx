import React, { useState, useEffect } from 'react';
import { CalendarPlus } from 'lucide-react';

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Target Date: September 5, 2026 at 16:00:00 (4:00 PM)
    const weddingDate = new Date('2026-09-05T16:00:00').getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAddToGoogleCalendar = () => {
    const title = encodeURIComponent('Boda Mario & Danitza');
    const details = encodeURIComponent(
      'Celebración del matrimonio de Mario & Danitza en Parroquia de San Miguel y Hacienda Los Arcángeles, CDMX.'
    );
    const location = encodeURIComponent('Parroquia de San Miguel, CDMX');
    // Sept 5, 2026 16:00 to Sept 6, 2026 02:00 UTC-6 (approx 20260905T220000Z)
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20260905T220000Z/20260906T080000Z&details=${details}&location=${location}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-12 sm:py-16 px-4 max-w-4xl mx-auto">
      <div className="bg-[#F2F0EB] p-8 sm:p-14 text-center border border-[#1A1A1A]/15 relative shadow-2xs">
        <div className="sans text-[10px] uppercase font-bold tracking-[0.25em] text-[#1A1A1A]/50 mb-8 sm:mb-10 flex items-center justify-center gap-3">
          <div className="w-8 h-px bg-[#1A1A1A]/20" />
          <span>Cuenta Regresiva — Boda Mario &amp; Danitza</span>
          <div className="w-8 h-px bg-[#1A1A1A]/20" />
        </div>

        <div className="flex justify-center items-center gap-6 sm:gap-12 md:gap-16">
          <div className="flex flex-col items-center">
            <span className="serif text-5xl sm:text-7xl md:text-8xl text-[#1A1A1A] font-normal tracking-tighter-custom mb-1">
              {timeLeft.days}
            </span>
            <span className="sans text-[10px] sm:text-[11px] text-[#C4A484] uppercase font-bold tracking-[0.2em]">
              Días
            </span>
          </div>

          <span className="serif text-3xl sm:text-5xl text-[#C4A484]/50 mb-6">:</span>

          <div className="flex flex-col items-center">
            <span className="serif text-5xl sm:text-7xl md:text-8xl text-[#1A1A1A] font-normal tracking-tighter-custom mb-1">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="sans text-[10px] sm:text-[11px] text-[#C4A484] uppercase font-bold tracking-[0.2em]">
              Horas
            </span>
          </div>

          <span className="serif text-3xl sm:text-5xl text-[#C4A484]/50 mb-6">:</span>

          <div className="flex flex-col items-center">
            <span className="serif text-5xl sm:text-7xl md:text-8xl text-[#1A1A1A] font-normal tracking-tighter-custom mb-1">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="sans text-[10px] sm:text-[11px] text-[#C4A484] uppercase font-bold tracking-[0.2em]">
              Min
            </span>
          </div>

          <span className="serif text-3xl sm:text-5xl text-[#C4A484]/50 mb-6 hidden sm:inline">:</span>

          <div className="flex flex-col items-center hidden sm:flex">
            <span className="serif text-5xl sm:text-7xl md:text-8xl text-[#1A1A1A] font-normal tracking-tighter-custom mb-1">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="sans text-[10px] sm:text-[11px] text-[#C4A484] uppercase font-bold tracking-[0.2em]">
              Seg
            </span>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#1A1A1A]/15 flex justify-center">
          <button
            onClick={handleAddToGoogleCalendar}
            className="inline-flex items-center gap-2.5 sans text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] transition-colors py-3 px-6 border border-[#1A1A1A] cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 text-[#C4A484]" />
            <span>Agendar en Google Calendar</span>
          </button>
        </div>
      </div>
    </section>
  );
};
