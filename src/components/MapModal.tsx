import React from 'react';
import { X, MapPin, ExternalLink, Navigation, Copy, Check } from 'lucide-react';
import { VenueInfo } from '../types';

interface MapModalProps {
  venue: VenueInfo | null;
  onClose: () => void;
}

export const MapModal: React.FC<MapModalProps> = ({ venue, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  if (!venue) return null;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(`${venue.placeName}, ${venue.address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs animate-fadeIn">
      <div className="bg-[#F9F8F6] border border-[#1A1A1A] w-full max-w-2xl overflow-hidden shadow-2xl relative animate-scaleUp text-[#1A1A1A]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#1A1A1A]/15 bg-[#F2F0EB]">
          <div>
            <span className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#C4A484]">
              Ubicación de {venue.title}
            </span>
            <h3 className="serif text-2xl sm:text-3xl text-[#1A1A1A]">{venue.placeName}</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#1A1A1A] hover:text-[#C4A484] p-2 transition-colors cursor-pointer"
            aria-label="Cerrar mapa"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="flex items-start justify-between gap-4 bg-[#F2F0EB] p-4 border border-[#1A1A1A]/15">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C4A484] shrink-0 mt-0.5" />
              <div>
                <p className="sans font-bold text-[#1A1A1A] text-sm">{venue.placeName}</p>
                <p className="sans text-xs text-[#1A1A1A]/70">{venue.address}</p>
              </div>
            </div>

            <button
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1.5 sans text-[10px] uppercase font-extrabold tracking-wider text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] border border-[#1A1A1A] px-3 py-1.5 transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#C4A484]" />
                  <span>¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Dirección</span>
                </>
              )}
            </button>
          </div>

          {/* Map Embed Frame */}
          <div className="w-full h-64 sm:h-80 bg-[#F2F0EB] border border-[#1A1A1A]/20 relative overflow-hidden">
            <iframe
              title={`Mapa de ${venue.placeName}`}
              src={venue.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>

          {/* Directions Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#F9F8F6] py-3.5 px-4 sans text-[10px] uppercase font-extrabold tracking-[0.2em] hover:bg-[#C4A484] hover:text-[#1A1A1A] transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Abrir en Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
            </a>

            <a
              href={venue.wazeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-[#1A1A1A] text-[#1A1A1A] py-3.5 px-4 sans text-[10px] uppercase font-extrabold tracking-[0.2em] bg-[#F2F0EB] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#C4A484]" />
              <span>Abrir en Waze</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
