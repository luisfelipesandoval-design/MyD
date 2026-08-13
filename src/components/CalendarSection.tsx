import React from 'react';

export const CalendarSection: React.FC = () => {
  const daysOfWeek = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  const totalDays = 30; // Sept 2026 has 30 days
  const startEmptySlots = 2; // Sept 1, 2026 is Tuesday (D=0, L=1, M=2)

  return (
    <section className="py-16 sm:py-20 text-center px-4 max-w-2xl mx-auto">
      <div className="bg-[#F9F8F6] border border-[#1A1A1A]/15 p-8 sm:p-12 shadow-2xs">
        <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#C4A484] mb-3">
          El Mes Marcado
        </div>

        <h2 className="serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal mb-8 tracking-tighter-custom">
          Septiembre 2026
        </h2>

        <div className="max-w-xs mx-auto grid grid-cols-7 gap-y-4 gap-x-2 text-sm text-[#1A1A1A]">
          {/* Days of week header */}
          {daysOfWeek.map((day, idx) => (
            <div key={idx} className="sans font-extrabold text-[11px] text-[#1A1A1A]/60 uppercase tracking-widest py-1 border-b border-[#1A1A1A]/10">
              {day}
            </div>
          ))}

          {/* Blank slots before Sept 1 */}
          {Array.from({ length: startEmptySlots }).map((_, i) => (
            <span key={`empty-${i}`} />
          ))}

          {/* Days of Sept 2026 */}
          {Array.from({ length: totalDays }).map((_, i) => {
            const dayNum = i + 1;
            const isBigDay = dayNum === 5;

            if (isBigDay) {
              return (
                <div key={dayNum} className="relative flex flex-col items-center justify-center my-0.5">
                  <span className="bg-[#1A1A1A] text-[#F9F8F6] w-8 h-8 rounded-none flex items-center justify-center serif text-sm font-bold shadow-xs border border-[#1A1A1A]">
                    5
                  </span>
                  <span className="absolute -bottom-6 sans text-[8px] uppercase tracking-widest text-[#1A1A1A] font-extrabold whitespace-nowrap bg-[#C4A484] text-[#1A1A1A] px-1.5 py-0.5 border border-[#1A1A1A]/20">
                    El Gran Día
                  </span>
                </div>
              );
            }

            return (
              <span key={dayNum} className="py-1 text-sm font-light text-[#1A1A1A]/70">
                {dayNum}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};
