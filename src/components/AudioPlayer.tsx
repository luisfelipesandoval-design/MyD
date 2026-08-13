import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, X } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying, onTogglePlay }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [showPlayerWidget, setShowPlayerWidget] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isGeneratingRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);

  // Gentle romantic piano chord synth generator using Web Audio API
  useEffect(() => {
    if (isPlaying) {
      startRomanticMelody();
    } else {
      stopRomanticMelody();
    }
    return () => {
      stopRomanticMelody();
    };
  }, [isPlaying]);

  const startRomanticMelody = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      isGeneratingRef.current = true;
      playChordSequence();
    } catch (e) {
      console.warn("Audio context playback error:", e);
    }
  };

  const stopRomanticMelody = () => {
    isGeneratingRef.current = false;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Romantic gentle chord progression notes (frequencies in Hz)
  // C major / A minor / F major / G major arpeggios
  const chords = [
    [261.63, 329.63, 392.00, 523.25], // C4, E4, G4, C5
    [220.00, 261.63, 329.63, 440.00], // A3, C4, E4, A4
    [174.61, 220.00, 261.63, 349.23], // F3, A3, C4, F4
    [196.00, 246.94, 293.66, 392.00], // G3, B3, D4, G4
  ];

  const playChordSequence = () => {
    if (!isGeneratingRef.current || !audioCtxRef.current) return;

    let step = 0;
    let chordIdx = 0;

    const playNextNote = () => {
      if (!isGeneratingRef.current || !audioCtxRef.current) return;
      if (isMuted) {
        timerRef.current = window.setTimeout(playNextNote, 400);
        return;
      }

      const currentChord = chords[chordIdx];
      const noteFreq = currentChord[step % currentChord.length];

      try {
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(noteFreq, ctx.currentTime);

        // Soft envelope for warm piano/harp feel
        const now = ctx.currentTime;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 1.8);
      } catch (err) {
        // Safe fallback
      }

      step++;
      if (step >= 8) {
        step = 0;
        chordIdx = (chordIdx + 1) % chords.length;
      }

      timerRef.current = window.setTimeout(playNextNote, 450);
    };

    playNextNote();
  };

  return (
    <>
      {isPlaying && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center bg-[#FDFCF9] border border-[#2D312E]/20 shadow-lg p-3 text-[#2D312E] space-x-3 transition-all animate-fadeIn">
          <div className="flex items-center space-x-2">
            <Music className="w-4 h-4 text-[#6B755B] animate-bounce" />
            <div className="text-xs">
              <p className="font-serif font-medium leading-tight">Canción de Mario & Danitza</p>
              <p className="text-[10px] text-[#5f5e59]">Música romántica en vivo</p>
            </div>
          </div>

          <div className="flex items-center space-x-1 border-l border-[#2D312E]/10 pl-3">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1 hover:text-[#6B755B] transition-colors"
              title={isMuted ? "Activar sonido" : "Silenciar"}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onTogglePlay}
              className="p-1 hover:text-[#6B755B] transition-colors"
              title="Pausar"
            >
              <Pause className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
