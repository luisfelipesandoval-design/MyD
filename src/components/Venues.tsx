import React from 'react';
import { MapPin, Castle } from 'lucide-react';
import { VenueInfo } from '../types';

interface VenuesProps {
  onOpenMap: (venue: VenueInfo) => void;
}

export const Venues: React.FC<VenuesProps> = ({ onOpenMap }) => {
  const venuesData: VenueInfo[] = [
    {
      id: 'ceremonia',
      title: 'Ceremonia',
      placeName: 'Parroquia de San Miguel',
      address: 'Centro Histórico, CDMX',
      time: '16:00 HRS',
      icon: 'church',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.583526543152!2d-99.13532652391218!3d19.43260768184518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f92b02f6233d%3A0x6b4490f845d22220!2sCatedral%20Metropolitana%20de%20la%20Ciudad%20de%20M%C3%A9xico!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx',
      googleMapsUrl: 'https://maps.google.com/?q=Parroquia+de+San+Miguel+Centro+Historico+CDMX',
      wazeUrl: 'https://waze.com/ul?q=Parroquia+de+San+Miguel+Centro+Historico+CDMX',
    },
    {
      id: 'recepcion',
      title: 'Recepción',
      placeName: 'Hacienda Los Arcángeles',
      address: 'Carretera Federal 57',
      time: '17:45 HRS',
      icon: 'festival',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59648.27589252063!2d-100.78311100366213!3d20.91436151703223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842b524cb1111111%3A0x1111111111111111!2sHacienda%20Los%20Arc%C3%A1ngeles!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx',
      googleMapsUrl: 'https://maps.google.com/?q=Hacienda+Los+Arcangeles+Carretera+Federal+57',
      wazeUrl: 'https://waze.com/ul?q=Hacienda+Los+Arcangeles+Carretera+Federal+57',
    },
  ];

  return (
    <section className="py-16 sm:py-24 px-6 sm:px-12 max-w-5xl mx-auto" id="venue">
      <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
        <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#C4A484] mb-3">
          — Ubicación &amp; Accesos —
        </div>
        <h2 className="serif text-4xl sm:text-5xl text-[#1A1A1A] font-normal tracking-tighter-custom">
          Lugar del Evento
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        {/* Ceremonia Card (Paper / Sand Editorial Card) */}
        <div className="bg-[#F2F0EB] p-10 sm:p-14 flex flex-col items-center text-center border border-[#1A1A1A]/20 shadow-2xs hover:border-[#1A1A1A] transition-all duration-300 relative group">
          <span className="sans text-[9px] uppercase font-bold tracking-[0.2em] text-[#C4A484] mb-4">
            01 — 16:00 HRS
          </span>
          <MapPin className="w-9 h-9 text-[#1A1A1A] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="serif text-3xl sm:text-4xl text-[#1A1A1A] mb-3 font-normal tracking-tighter-custom">
            Ceremonia
          </h3>
          <p className="sans text-base sm:text-lg text-[#1A1A1A] mb-1 font-bold">
            Parroquia de San Miguel
          </p>
          <p className="sans text-xs text-[#1A1A1A]/60 uppercase tracking-widest mb-10 font-bold">
            Centro Histórico, CDMX
          </p>
          <button
            onClick={() => onOpenMap(venuesData[0])}
            className="mt-auto w-full bg-[#1A1A1A] text-[#F9F8F6] sans text-[10px] uppercase font-extrabold tracking-[0.2em] py-3.5 hover:bg-[#C4A484] hover:text-[#1A1A1A] transition-colors cursor-pointer"
          >
            Ver Mapa &amp; Indicaciones
          </button>
        </div>

        {/* Recepción Card (Dark Ink Editorial Card) */}
        <div className="bg-[#1A1A1A] text-[#F9F8F6] p-10 sm:p-14 flex flex-col items-center text-center border border-[#1A1A1A] shadow-2xs hover:shadow-lg transition-all duration-300 relative group">
          <span className="sans text-[9px] uppercase font-bold tracking-[0.2em] text-[#C4A484] mb-4">
            02 — 17:45 HRS
          </span>
          <Castle className="w-9 h-9 text-[#C4A484] mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="serif text-3xl sm:text-4xl text-[#F9F8F6] mb-3 font-normal tracking-tighter-custom">
            Recepción
          </h3>
          <p className="sans text-base sm:text-lg text-[#F9F8F6] mb-1 font-bold">
            Hacienda Los Arcángeles
          </p>
          <p className="sans text-xs text-[#F9F8F6]/60 uppercase tracking-widest mb-10 font-bold">
            Carretera Federal 57
          </p>
          <button
            onClick={() => onOpenMap(venuesData[1])}
            className="mt-auto w-full bg-[#C4A484] text-[#1A1A1A] sans text-[10px] uppercase font-extrabold tracking-[0.2em] py-3.5 hover:bg-[#F9F8F6] transition-colors cursor-pointer"
          >
            Ver Mapa &amp; Indicaciones
          </button>
        </div>
      </div>
    </section>
  );
};
