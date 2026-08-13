import React, { useState, useEffect } from 'react';
import { Menu, X, Music, Heart } from 'lucide-react';

interface NavbarProps {
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isPlayingAudio, onToggleAudio }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Nuestra Historia', href: '#our-story' },
    { name: 'Itinerario', href: '#itinerary' },
    { name: 'Ubicación', href: '#venue' },
    { name: 'Vestimenta', href: '#dress-code' },
    { name: 'RSVP', href: '#rsvp' },
    { name: 'Mesa de Regalos', href: '#gifts' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out px-6 sm:px-12 py-4 sm:py-5 flex justify-between items-center ${
          isScrolled
            ? 'bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1A1A1A]/15 shadow-xs'
            : 'bg-[#F2F0EB]/90 backdrop-blur-xs border-b border-[#1A1A1A]/10'
        }`}
      >
        <a
          href="#"
          className="flex items-center gap-3 group"
        >
          <span className="serif font-bold text-2xl sm:text-3xl text-[#1A1A1A] tracking-tighter-custom">
            M &amp; D
          </span>
          <span className="hidden sm:inline-block sans text-[9px] uppercase font-bold tracking-[0.2em] text-[#1A1A1A]/50 border-l border-[#1A1A1A]/20 pl-3">
            ISSUE N° 09 — 05.09.2026
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="sans text-[11px] uppercase font-bold tracking-[0.15em] text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right CTA / Audio indicator */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={onToggleAudio}
            className={`flex items-center gap-2 px-3 py-1.5 sans text-[10px] uppercase font-bold tracking-[0.15em] border transition-all duration-300 cursor-pointer ${
              isPlayingAudio
                ? 'border-[#C4A484] text-[#C4A484] bg-[#C4A484]/10 animate-pulse-subtle'
                : 'border-[#1A1A1A]/30 text-[#1A1A1A]/70 hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
            }`}
            title="Escuchar música"
          >
            <Music className={`w-3.5 h-3.5 ${isPlayingAudio ? 'animate-spin' : ''}`} />
            <span>{isPlayingAudio ? 'Sonando ♪' : 'Música'}</span>
          </button>

          <a
            href="#rsvp"
            className="bg-[#1A1A1A] text-[#F9F8F6] px-5 py-2 sans text-[10px] uppercase font-extrabold tracking-[0.2em] hover:bg-[#C4A484] hover:text-[#1A1A1A] transition-colors duration-300"
          >
            RSVP
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center space-x-3">
          <button
            onClick={onToggleAudio}
            className={`p-2 border transition-colors ${
              isPlayingAudio
                ? 'border-[#C4A484] text-[#C4A484] bg-[#C4A484]/10'
                : 'border-[#1A1A1A]/20 text-[#1A1A1A]'
            }`}
            aria-label="Reproducir música"
          >
            <Music className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#1A1A1A] p-1.5 focus:outline-hidden"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F6] pt-24 px-8 pb-12 flex flex-col justify-between md:hidden border-b border-[#1A1A1A]/20 animate-fadeIn">
          <div className="flex flex-col space-y-6 text-center">
            <div className="serif font-bold text-3xl text-[#1A1A1A] tracking-tighter-custom mb-2">Mario &amp; Danitza</div>
            <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] opacity-50 mb-4">MUSE ISSUE NO. 09 — BODA</div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#1A1A1A] serif text-2xl hover:text-[#C4A484] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col space-y-4 pt-8 border-t border-[#1A1A1A]/15 text-center">
            <a
              href="#rsvp"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-[#1A1A1A] text-[#F9F8F6] py-3.5 sans text-[11px] uppercase tracking-[0.2em] font-extrabold hover:bg-[#C4A484] hover:text-[#1A1A1A] transition-colors"
            >
              Confirmar Asistencia
            </a>
            <p className="sans text-[10px] uppercase font-bold tracking-[0.15em] text-[#1A1A1A]/50">05.09.2026 — CDMX, México</p>
          </div>
        </div>
      )}
    </>
  );
};
