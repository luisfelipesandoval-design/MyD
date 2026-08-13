import React, { useState, useEffect } from 'react';
import { CheckCircle2, HeartHandshake, Edit3, Send } from 'lucide-react';
import { RSVPData } from '../types';

export const RSVPSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no' | null>(null);
  const [guestsCount, setGuestsCount] = useState<number>(1);
  const [guestNames, setGuestNames] = useState('');
  const [dietaryRestrictions, setDietaryRestrictions] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [savedData, setSavedData] = useState<RSVPData | null>(null);

  useEffect(() => {
    const existing = localStorage.getItem('mario_danitza_rsvp');
    if (existing) {
      try {
        const parsed: RSVPData = JSON.parse(existing);
        setSavedData(parsed);
        setSubmitted(true);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !attending) return;

    const newRsvp: RSVPData = {
      fullName,
      attending,
      guestsCount: attending === 'yes' ? guestsCount : 0,
      guestNames: attending === 'yes' ? guestNames : '',
      dietaryRestrictions,
      message,
      submittedAt: new Date().toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    localStorage.setItem('mario_danitza_rsvp', JSON.stringify(newRsvp));
    setSavedData(newRsvp);
    setSubmitted(true);
  };

  const handleEdit = () => {
    if (savedData) {
      setFullName(savedData.fullName);
      setAttending(savedData.attending);
      setGuestsCount(savedData.guestsCount || 1);
      setGuestNames(savedData.guestNames || '');
      setDietaryRestrictions(savedData.dietaryRestrictions || '');
      setMessage(savedData.message || '');
    }
    setSubmitted(false);
  };

  return (
    <section
      className="py-16 sm:py-24 border-t border-[#1A1A1A]/15 mt-16 sm:mt-24 px-6 sm:px-12 bg-[#F9F8F6]"
      id="rsvp"
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="sans text-[10px] uppercase font-bold tracking-[0.2em] text-[#C4A484] mb-3">
          — Confirmación de Asistencia —
        </div>
        <h2 className="serif text-4xl sm:text-5xl text-[#1A1A1A] font-normal mb-10 sm:mb-12 tracking-tighter-custom">
          Confirma Tu Asistencia
        </h2>

        {submitted && savedData ? (
          <div className="bg-[#F2F0EB] border border-[#1A1A1A]/20 p-8 sm:p-12 text-center space-y-6 animate-fadeIn shadow-2xs">
            <div className="w-12 h-12 bg-[#1A1A1A] text-[#C4A484] rounded-none flex items-center justify-center mx-auto border border-[#1A1A1A]">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="serif text-3xl text-[#1A1A1A]">
              ¡Gracias, {savedData.fullName}!
            </h3>

            <p className="sans text-sm text-[#1A1A1A]/80 leading-relaxed font-normal">
              {savedData.attending === 'yes'
                ? `Hemos registrado tu asistencia (${savedData.guestsCount} persona${savedData.guestsCount > 1 ? 's' : ''}). ¡Estamos muy felices de contar contigo en este día tan especial!`
                : 'Agradecemos mucho tu respuesta. Sentiremos tu ausencia, pero agradecemos tu cariño y buenos deseos.'}
            </p>

            {savedData.submittedAt && (
              <p className="sans text-[10px] text-[#1A1A1A]/60 uppercase font-bold tracking-widest border-t border-[#1A1A1A]/15 pt-4">
                Confirmado el {savedData.submittedAt}
              </p>
            )}

            <button
              onClick={handleEdit}
              className="inline-flex items-center gap-2 sans text-[10px] uppercase font-extrabold tracking-[0.2em] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] border border-[#1A1A1A] px-5 py-2.5 bg-[#F9F8F6] transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Modificar Respuesta</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 text-left bg-[#F2F0EB] p-8 sm:p-12 border border-[#1A1A1A]/15 shadow-2xs">
            {/* Full Name Input */}
            <div className="relative">
              <input
                id="name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder=" "
                className="w-full bg-transparent border-0 border-b border-[#1A1A1A]/40 text-[#1A1A1A] text-base focus:ring-0 focus:border-[#1A1A1A] peer py-2.5 px-0 font-normal"
              />
              <label
                htmlFor="name"
                className="absolute left-0 top-2.5 sans text-xs text-[#1A1A1A]/60 transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-valid:-top-4 peer-valid:text-[10px] uppercase tracking-widest pointer-events-none font-bold"
              >
                Nombre Completo *
              </label>
            </div>

            {/* Attendance Radios */}
            <div className="space-y-3 pt-2">
              <p className="sans text-xs text-[#1A1A1A]/70 uppercase font-bold tracking-widest">
                ¿Asistirá? *
              </p>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`flex-1 py-3 text-center sans text-xs uppercase font-extrabold tracking-wider border transition-all cursor-pointer ${
                    attending === 'yes'
                      ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#F9F8F6]'
                      : 'border-[#1A1A1A]/30 text-[#1A1A1A]/70 hover:border-[#1A1A1A]'
                  }`}
                >
                  Sí, allí estaré
                </button>

                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`flex-1 py-3 text-center sans text-xs uppercase font-extrabold tracking-wider border transition-all cursor-pointer ${
                    attending === 'no'
                      ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#F9F8F6]'
                      : 'border-[#1A1A1A]/30 text-[#1A1A1A]/70 hover:border-[#1A1A1A]'
                  }`}
                >
                  No podré asistir
                </button>
              </div>
            </div>

            {/* If Attending: Additional Details */}
            {attending === 'yes' && (
              <div className="space-y-6 pt-2 border-l-2 border-[#C4A484] pl-4 bg-[#F9F8F6] p-4 border border-[#1A1A1A]/10 transition-all">
                {/* Number of Guests */}
                <div>
                  <label className="block sans text-xs text-[#1A1A1A]/70 uppercase font-bold tracking-widest mb-2">
                    Número de Asistentes
                  </label>
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full bg-[#F2F0EB] border border-[#1A1A1A]/30 text-[#1A1A1A] py-2.5 px-3 text-sm focus:outline-hidden focus:border-[#1A1A1A] font-normal"
                  >
                    <option value={1}>1 Persona (Solo yo)</option>
                    <option value={2}>2 Personas (Yo + 1 Acompañante)</option>
                    <option value={3}>3 Personas</option>
                  </select>
                </div>

                {guestsCount > 1 && (
                  <div>
                    <label className="block sans text-xs text-[#1A1A1A]/70 uppercase font-bold tracking-widest mb-1.5">
                      Nombre de Acompañante(s)
                    </label>
                    <input
                      type="text"
                      value={guestNames}
                      onChange={(e) => setGuestNames(e.target.value)}
                      placeholder="Ej. Juan Pérez"
                      className="w-full bg-[#F2F0EB] border border-[#1A1A1A]/30 text-[#1A1A1A] py-2.5 px-3 text-sm focus:outline-hidden focus:border-[#1A1A1A] font-normal"
                    />
                  </div>
                )}

                {/* Dietary restrictions */}
                <div>
                  <label className="block sans text-xs text-[#1A1A1A]/70 uppercase font-bold tracking-widest mb-1.5">
                    Restricciones Alimentarias / Alergias (Opcional)
                  </label>
                  <input
                    type="text"
                    value={dietaryRestrictions}
                    onChange={(e) => setDietaryRestrictions(e.target.value)}
                    placeholder="Ej. Vegetariano, celíaco, etc."
                    className="w-full bg-[#F2F0EB] border border-[#1A1A1A]/30 text-[#1A1A1A] py-2.5 px-3 text-sm focus:outline-hidden focus:border-[#1A1A1A] font-normal"
                  />
                </div>
              </div>
            )}

            {/* Message to Couple */}
            <div>
              <label className="block sans text-xs text-[#1A1A1A]/70 uppercase font-bold tracking-widest mb-1.5">
                Mensaje para los Novios (Opcional)
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="¡Escribe un lindo mensaje para Mario & Danitza!"
                className="w-full bg-[#F9F8F6] border border-[#1A1A1A]/30 text-[#1A1A1A] p-3 text-sm focus:outline-hidden focus:border-[#1A1A1A] font-normal"
              />
            </div>

            <button
              type="submit"
              disabled={!fullName.trim() || !attending}
              className={`w-full py-4 sans text-[10px] uppercase tracking-[0.2em] font-extrabold transition-all mt-8 flex items-center justify-center gap-2 cursor-pointer ${
                fullName.trim() && attending
                  ? 'bg-[#1A1A1A] text-[#F9F8F6] hover:bg-[#C4A484] hover:text-[#1A1A1A]'
                  : 'bg-[#1A1A1A]/30 text-[#F9F8F6]/60 cursor-not-allowed'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Confirmar Respuesta</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
