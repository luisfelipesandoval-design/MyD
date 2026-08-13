import React, { useState } from 'react';
import { Copy, Check, Gift, Building2, ExternalLink, X, Heart, Mail, ShieldAlert } from 'lucide-react';

export const GiftRegistryAndFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [showRegistryModal, setShowRegistryModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const bankAccount = {
    bank: 'BBVA México',
    holder: 'Mario & Danitza',
    clabe: '012 180 0154829103 4',
    accountNumber: '1548291034',
  };

  const handleCopyClabe = () => {
    navigator.clipboard.writeText(bankAccount.clabe.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <footer
        className="flex flex-col items-center justify-center space-y-10 py-20 w-full text-center bg-[#1A1A1A] text-[#F9F8F6] border-t border-[#1A1A1A] relative"
        id="gifts"
      >
        {/* Mesa de Regalos Section */}
        <div className="mb-4 max-w-lg mx-auto px-6">
          <div className="sans text-[10px] uppercase font-bold tracking-[0.25em] text-[#C4A484] mb-4">
            — Muestra de Afecto —
          </div>

          <div className="w-12 h-12 border border-[#C4A484] bg-[#1A1A1A] flex items-center justify-center mx-auto mb-6">
            <Gift className="w-6 h-6 text-[#C4A484]" />
          </div>

          <h2 className="serif text-4xl sm:text-5xl text-[#F9F8F6] mb-6 font-normal tracking-tighter-custom">
            Mesa de Regalos
          </h2>

          <p className="sans text-sm sm:text-base text-[#F9F8F6]/80 mb-8 font-normal leading-relaxed">
            El mejor regalo que podemos recibir es tu compañía. Pero si deseas tener un detalle con nosotros puedes hacerlo a través de:
          </p>

          <div className="space-y-4 bg-[#F2F0EB] p-6 border border-[#F2F0EB] text-[#1A1A1A] shadow-xs">
            <p className="sans text-[10px] text-[#1A1A1A]/70 uppercase tracking-[0.2em] font-extrabold">
              Cuenta para Transferencias
            </p>

            <div className="bg-[#F9F8F6] p-4 border border-[#1A1A1A]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div>
                <p className="sans text-[9px] text-[#1A1A1A]/60 uppercase font-extrabold tracking-wider">CLABE Interbancaria ({bankAccount.bank})</p>
                <p className="font-mono text-xs sm:text-sm text-[#1A1A1A] tracking-wider font-bold">
                  {bankAccount.clabe}
                </p>
              </div>

              <button
                onClick={handleCopyClabe}
                className="w-full sm:w-auto bg-[#1A1A1A] text-[#F9F8F6] sans text-[10px] uppercase font-bold tracking-wider py-2.5 px-4 hover:bg-[#C4A484] hover:text-[#1A1A1A] transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C4A484]" />
                    <span>¡Copiada!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar CLABE</span>
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => setShowRegistryModal(true)}
              className="sans text-[10px] text-[#1A1A1A] hover:text-[#C4A484] underline underline-offset-4 tracking-widest uppercase font-extrabold transition-colors pt-2 cursor-pointer inline-block"
            >
              Mesa de Regalos Departamentales (Liverpool &amp; Palacio)
            </button>
          </div>
        </div>

        <div className="w-24 h-px bg-[#C4A484]/40 mx-auto" />

        {/* Footer Brand Logo */}
        <a
          href="#"
          className="serif text-4xl sm:text-5xl text-[#F9F8F6] font-normal tracking-tighter-custom hover:text-[#C4A484] transition-colors"
        >
          Mario &amp; Danitza
        </a>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 px-4 sans text-[11px] uppercase font-bold tracking-[0.15em] text-[#F9F8F6]/70">
          <button
            onClick={() => setShowRegistryModal(true)}
            className="hover:text-[#C4A484] transition-colors cursor-pointer"
          >
            Mesa de Regalos
          </button>
          <button
            onClick={() => setShowContactModal(true)}
            className="hover:text-[#C4A484] transition-colors cursor-pointer"
          >
            Contacto
          </button>
          <button
            onClick={() => setShowPrivacyModal(true)}
            className="hover:text-[#C4A484] transition-colors cursor-pointer"
          >
            Privacidad
          </button>
        </div>

        <p className="serif italic text-lg text-[#C4A484] pt-2">
          Con todo nuestro cariño, Mario &amp; Danitza
        </p>

        <p className="sans text-[10px] text-[#F9F8F6]/40 uppercase font-bold tracking-[0.2em]">
          © 05 . 09 . 2026 — CIUDAD DE MÉXICO
        </p>
      </footer>

      {/* Gift Registry Detail Modal */}
      {showRegistryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#F9F8F6] border border-[#1A1A1A] w-full max-w-lg p-6 sm:p-8 relative shadow-2xl animate-scaleUp text-[#1A1A1A]">
            <button
              onClick={() => setShowRegistryModal(false)}
              className="absolute top-4 right-4 text-[#1A1A1A] hover:text-[#C4A484] p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <Gift className="w-8 h-8 text-[#C4A484] mx-auto mb-2" />
              <h3 className="serif text-3xl text-[#1A1A1A]">Mesa de Regalos</h3>
              <p className="sans text-xs text-[#1A1A1A]/70 uppercase font-bold tracking-wider mt-1">
                Agradecemos profundamente tu cariño
              </p>
            </div>

            <div className="space-y-6">
              {/* Transfer Details */}
              <div className="bg-[#F2F0EB] p-4 border border-[#1A1A1A]/20 space-y-2">
                <p className="sans text-xs uppercase tracking-widest text-[#1A1A1A] font-extrabold flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#C4A484]" />
                  <span>Transferencia Bancaria</span>
                </p>
                <div className="sans text-xs text-[#1A1A1A]/80 space-y-1">
                  <p><strong className="text-[#1A1A1A]">Banco:</strong> {bankAccount.bank}</p>
                  <p><strong className="text-[#1A1A1A]">Titular:</strong> {bankAccount.holder}</p>
                  <p><strong className="text-[#1A1A1A]">CLABE:</strong> {bankAccount.clabe}</p>
                  <p><strong className="text-[#1A1A1A]">Cuenta:</strong> {bankAccount.accountNumber}</p>
                </div>
              </div>

              {/* Department Stores */}
              <div className="space-y-3">
                <p className="sans text-xs uppercase tracking-widest text-[#1A1A1A] font-extrabold">
                  Tiendas Departamentales
                </p>

                <div className="border border-[#1A1A1A]/20 p-3.5 flex justify-between items-center bg-[#F2F0EB]">
                  <div>
                    <p className="sans font-bold text-sm text-[#1A1A1A]">Liverpool</p>
                    <p className="sans text-xs text-[#1A1A1A]/60">Evento Nro. 51284902</p>
                  </div>
                  <a
                    href="https://mesaderegalos.liverpool.com.mx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sans text-[10px] text-[#1A1A1A] bg-[#C4A484] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] px-3 py-1.5 transition-colors flex items-center gap-1 uppercase tracking-wider font-bold"
                  >
                    <span>Ir a Liverpool</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="border border-[#1A1A1A]/20 p-3.5 flex justify-between items-center bg-[#F2F0EB]">
                  <div>
                    <p className="sans font-bold text-sm text-[#1A1A1A]">El Palacio de Hierro</p>
                    <p className="sans text-xs text-[#1A1A1A]/60">Evento Nro. 3847291</p>
                  </div>
                  <a
                    href="https://www.elpalaciodehierro.com/mesa-de-regalos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sans text-[10px] text-[#1A1A1A] bg-[#C4A484] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] px-3 py-1.5 transition-colors flex items-center gap-1 uppercase tracking-wider font-bold"
                  >
                    <span>Ir a Palacio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#F9F8F6] border border-[#1A1A1A] w-full max-w-md p-6 sm:p-8 relative shadow-2xl text-center text-[#1A1A1A]">
            <button
              onClick={() => setShowContactModal(false)}
              className="absolute top-4 right-4 text-[#1A1A1A] p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <Mail className="w-8 h-8 text-[#C4A484] mx-auto mb-3" />
            <h3 className="serif text-3xl text-[#1A1A1A] mb-2">Contacto</h3>
            <p className="sans text-xs text-[#1A1A1A]/70 leading-relaxed mb-4 font-normal">
              ¿Tienes alguna duda sobre la boda o la recepción? ¡Ponte en contacto con nosotros!
            </p>

            <div className="bg-[#F2F0EB] p-4 border border-[#1A1A1A]/15 space-y-2 sans text-xs text-[#1A1A1A] font-bold">
              <p>✉️ Email: boda.mario.danitza@gmail.com</p>
              <p>📱 WhatsApp: +52 55 1234 5678</p>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#F9F8F6] border border-[#1A1A1A] w-full max-w-md p-6 sm:p-8 relative shadow-2xl text-center text-[#1A1A1A]">
            <button
              onClick={() => setShowPrivacyModal(false)}
              className="absolute top-4 right-4 text-[#1A1A1A] p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <ShieldAlert className="w-8 h-8 text-[#C4A484] mx-auto mb-3" />
            <h3 className="serif text-3xl text-[#1A1A1A] mb-2">Privacidad</h3>
            <p className="sans text-xs text-[#1A1A1A]/80 leading-relaxed font-normal">
              La información proporcionada en la confirmación de asistencia (RSVP) es exclusivamente de carácter privado para la organización del evento de boda de Mario &amp; Danitza y no se compartirá con terceros.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
