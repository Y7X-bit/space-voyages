import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

// Ambient drone generated via Web Audio API — no external file needed
const createSpaceDrone = (ctx: AudioContext): { node: GainNode; stop: () => void } => {
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0, ctx.currentTime);
  masterGain.connect(ctx.destination);

  const oscillators: OscillatorNode[] = [];

  const addTone = (freq: number, gainVal: number, detune = 0, type: OscillatorType = "sine") => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.detune.setValueAtTime(detune, ctx.currentTime);
    g.gain.setValueAtTime(gainVal, ctx.currentTime);
    osc.connect(g);
    g.connect(masterGain);
    osc.start();
    oscillators.push(osc);
  };

  // Deep sub bass
  addTone(40, 0.4, 0, "sine");
  // Mid drone
  addTone(80, 0.25, 5, "sine");
  addTone(80, 0.25, -5, "sine");
  // Harmonic shimmer
  addTone(160, 0.08, 8, "triangle");
  addTone(240, 0.04, -3, "triangle");
  // High shimmer
  addTone(320, 0.02, 12, "sine");

  // Slow LFO tremolo
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(0.07, ctx.currentTime);
  lfoGain.gain.setValueAtTime(0.12, ctx.currentTime);
  lfo.connect(lfoGain);
  lfoGain.connect(masterGain.gain);
  lfo.start();
  oscillators.push(lfo);

  return {
    node: masterGain,
    stop: () => oscillators.forEach((o) => { try { o.stop(); } catch {} }),
  };
};

const AmbientSoundToggle = () => {
  const [enabled, setEnabled] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneRef = useRef<{ node: GainNode; stop: () => void } | null>(null);
  const scrollVolRef = useRef(0);
  const rafRef = useRef<number>(0);

  // Show hint after 3s on first visit
  useEffect(() => {
    const t = setTimeout(() => setShowHint(true), 3000);
    return () => clearTimeout(t);
  }, []);

  const initAudio = useCallback(() => {
    if (audioCtxRef.current) return;
    audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    droneRef.current = createSpaceDrone(audioCtxRef.current);
  }, []);

  // Scroll-driven volume fade
  useEffect(() => {
    if (!enabled) return;

    const handleScroll = () => {
      const scrollFraction = Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight), 1);
      scrollVolRef.current = Math.min(scrollFraction * 1.4, 0.7); // max 70% volume
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const rampVolume = () => {
      if (!droneRef.current || !audioCtxRef.current) return;
      const gain = droneRef.current.node.gain;
      gain.setTargetAtTime(scrollVolRef.current, audioCtxRef.current.currentTime, 0.5);
      rafRef.current = requestAnimationFrame(rampVolume);
    };
    rampVolume();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  const toggle = () => {
    setUserInteracted(true);
    setShowHint(false);

    if (!enabled) {
      initAudio();
      if (audioCtxRef.current?.state === "suspended") audioCtxRef.current.resume();
      scrollVolRef.current = Math.min((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 1.4, 0.7);
      setEnabled(true);
    } else {
      if (droneRef.current && audioCtxRef.current) {
        droneRef.current.node.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.3);
      }
      setEnabled(false);
    }
  };

  return (
    <div className="relative">
      {/* Hint bubble */}
      <AnimatePresence>
        {showHint && !userInteracted && (
          <motion.div
            className="absolute right-full mr-2 top-1/2 -translate-y-1/2 whitespace-nowrap"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="text-xs text-white/60 font-body px-2.5 py-1 rounded-full"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              Enable ambient sound
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={toggle}
        aria-label={enabled ? "Mute ambient sound" : "Enable ambient sound"}
        className="relative rounded-full p-2.5 flex items-center justify-center overflow-hidden"
        style={{
          background: enabled
            ? "rgba(140,200,255,0.15)"
            : "rgba(255,255,255,0.06)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: enabled
            ? "1px solid rgba(140,200,255,0.3)"
            : "1px solid rgba(255,255,255,0.10)",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        {/* Sound wave ripple when enabled */}
        {enabled && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{ border: "1px solid rgba(140,200,255,0.4)" }}
              animate={{ scale: [1, 1.7, 2.2], opacity: [0.5, 0.2, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{ border: "1px solid rgba(140,200,255,0.3)" }}
              animate={{ scale: [1, 1.7, 2.2], opacity: [0.4, 0.15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.7 }}
            />
          </>
        )}

        <AnimatePresence mode="wait">
          {enabled ? (
            <motion.span
              key="on"
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 15 }}
              transition={{ duration: 0.2 }}
            >
              <Volume2 className="h-4 w-4 text-blue-200" />
            </motion.span>
          ) : (
            <motion.span
              key="off"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.2 }}
            >
              <VolumeX className="h-4 w-4 text-white/50" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default AmbientSoundToggle;
