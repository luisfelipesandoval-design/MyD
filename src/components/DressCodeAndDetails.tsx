import React from 'react';

export const DressCodeAndDetails: React.FC = () => {
  const colorPalette = [
    { name: 'Negro Editorial', hex: '#1A1A1A' },
    { name: 'Camel / Tan', hex: '#C4A484' },
    { name: 'Arena Suave', hex: '#E2E0D9' },
    { name: 'Verde Botánico', hex: '#6B755B' },
    { name: 'Terracota', hex: '#8C6D53' },
  ];

  return (
    <section className="py-16 sm:py-24 text-center px-6 sm:px-12 max-w-5xl mx-auto" id="dress-code">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-stretch">
        {/* Código de Vestimenta */}
        <div className="space-y-6 sm:space-y-8 p-8 sm:p-12 border border-[#1A1A1A]/15 bg-[#F9F8F6] shadow-2xs">
          <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#C4A484]">
            — Guía de Etiqueta —
          </div>

          <h2 className="serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal tracking-tighter-custom">
            Código de Vestimenta
          </h2>

          <div className="space-y-3">
            <p className="sans text-xs text-[#1A1A1A] uppercase tracking-[0.25em] font-extrabold">
              Rigurosa Etiqueta / Formal
            </p>
            <div className="sans text-sm text-[#1A1A1A]/80 space-y-1 font-normal">
              <p>Hombres: Terno oscuro y corbata</p>
              <p>Mujeres: Vestido largo, paleta sugerida</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#1A1A1A]/15">
            <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-bold mb-4">
              Sugerencia de Colores
            </p>
            <div className="flex justify-center items-center gap-3">
              {colorPalette.map((color, idx) => (
                <div
                  key={idx}
                  className="group relative flex flex-col items-center"
                >
                  <div
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-none border border-[#1A1A1A]/30 shadow-2xs transform transition-transform group-hover:scale-110 cursor-pointer"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                  <span className="absolute bottom-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A1A1A] text-[#F9F8F6] sans text-[9px] py-1 px-2.5 pointer-events-none whitespace-nowrap shadow-md uppercase tracking-wider font-bold">
                    {color.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* No Niños */}
        <div className="flex flex-col justify-center space-y-6 p-8 sm:p-12 border border-[#1A1A1A]/15 bg-[#F2F0EB] shadow-2xs h-full">
          <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#C4A484]">
            — Recomendación Importante —
          </div>

          <h2 className="serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal tracking-tighter-custom">
            Evento de Adultos
          </h2>
          <p className="sans text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed max-w-sm mx-auto font-normal">
            Amamos a los pequeños, pero en esta ocasión deseamos que los adultos disfruten plenamente del evento. Agradecemos tu amable comprensión.
          </p>
          <div className="pt-4 flex justify-center">
            <span className="serif text-xl italic text-[#C4A484]">Solamente Adultos</span>
          </div>
        </div>
      </div>
    </section>
  );
};
