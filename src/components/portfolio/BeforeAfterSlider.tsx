"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, ArrowLeftRight } from "lucide-react";

interface Props {
  beforeSrc:        string;
  afterSrc:         string;
  beforeLabel?:     string;
  afterLabel?:      string;
  alt?:             string;
  initialPosition?: number;
  showHint?:        boolean;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel     = "Avant",
  afterLabel      = "Après",
  alt             = "Comparaison avant/après",
  initialPosition = 50,
  showHint        = true,
}: Props) {
  const [pos,      setPos]      = useState(initialPosition);
  const [dragging, setDragging] = useState(false);
  const [hint,     setHint]     = useState(showHint);
  const containerRef = useRef<HTMLDivElement>(null);

  // ✅ CORRECTION 1 : calcPos ne dépend PAS de `pos`
  // On utilise un ref pour lire la largeur sans dépendance circulaire
  const calcPos = useCallback((clientX: number): number => {
    if (!containerRef.current) return 50;
    const rect = containerRef.current.getBoundingClientRect();
    return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  }, []); // ← dépendances vides : calcPos est stable

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
    setHint(false);
    setPos(calcPos(e.clientX));
  }, [calcPos]);

  // ✅ CORRECTION 2 : onTouchStart sur le handle uniquement,
  // pas sur le conteneur entier (évite de bloquer le scroll page)
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    // Ne pas appeler e.preventDefault() ici — ça bloque le scroll sur iOS
    setDragging(true);
    setHint(false);
    setPos(calcPos(e.touches[0].clientX));
  }, [calcPos]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (dragging) setPos(calcPos(e.clientX));
    };
    const onMouseUp = () => setDragging(false);

    // ✅ CORRECTION 3 : touchmove sur le conteneur avec passive:false
    // SEULEMENT quand on est en train de dragging (via un ref)
    const onTouchMove = (e: TouchEvent) => {
      if (!dragging) return;
      e.preventDefault(); // bloque le scroll SEULEMENT pendant le drag
      setPos(calcPos(e.touches[0].clientX));
    };
    const onTouchEnd = () => setDragging(false);

    window.addEventListener("mousemove",  onMouseMove);
    window.addEventListener("mouseup",    onMouseUp);
    window.addEventListener("touchmove",  onTouchMove, { passive: false });
    window.addEventListener("touchend",   onTouchEnd);

    return () => {
      window.removeEventListener("mousemove",  onMouseMove);
      window.removeEventListener("mouseup",    onMouseUp);
      window.removeEventListener("touchmove",  onTouchMove);
      window.removeEventListener("touchend",   onTouchEnd);
    };
  }, [dragging, calcPos]); // calcPos est stable → pas de re-subscribe inutile

  // Masquer le hint après 3 secondes
  useEffect(() => {
    if (!showHint) return;
    const t = setTimeout(() => setHint(false), 3000);
    return () => clearTimeout(t);
  }, [showHint]);

  // Navigation clavier (accessibilité)
  const onKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    setHint(false);
    setPos((p) => {
      if (e.key === "ArrowLeft")  return Math.max(0,   p - 2);
      if (e.key === "ArrowRight") return Math.min(100, p + 2);
      return p;
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none overflow-hidden rounded-2xl"
      style={{
        aspectRatio: "16/9",
        border: "1px solid rgba(255,255,255,0.08)",
        cursor: dragging ? "ew-resize" : "col-resize",
      }}
      onClick={(e) => {
        if (!dragging) {
          setPos(calcPos(e.clientX));
          setHint(false);
        }
      }}
      role="slider"
      aria-label={`Slider ${beforeLabel} / ${afterLabel}`}
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={onKey}
    >
      {/* ── Image AVANT (fond complet) ────────────────────────────── */}
      <div className="absolute inset-0">
        <Image
          src={beforeSrc}
          alt={`${alt} — ${beforeLabel}`}
          fill
          className="object-cover"
          draggable={false}
          priority
        />
      </div>

      {/* ── Image APRÈS (clipPath depuis le curseur vers la droite) ── */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        <Image
          src={afterSrc}
          alt={`${alt} — ${afterLabel}`}
          fill
          className="object-cover"
          draggable={false}
          priority
        />
      </div>

      {/* ── Ligne verticale orange ────────────────────────────────── */}
      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div
          className="w-[2px] h-full"
          style={{
            background: "#F5A623",
            boxShadow: dragging
              ? "0 0 20px rgba(245,166,35,0.9)"
              : "0 0 12px rgba(245,166,35,0.6)",
          }}
        />
      </div>

      {/* ── Handle (poignée draggable) ────────────────────────────── */}
      <motion.div
        className="absolute top-1/2 z-30"
        style={{
          left:   `${pos}%`,
          // ✅ CORRECTION 4 : transform CSS standard, pas prop Framer Motion
          // (Framer Motion gère x/y différemment des style CSS normaux)
          translateX: "-50%",
          translateY: "-50%",
          cursor: "ew-resize",
        }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
      >
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center"
          style={{
            background:  "#F5A623",
            border:      "3px solid #0D1B2E",
            boxShadow:   "0 4px 20px rgba(0,0,0,0.5), 0 0 20px rgba(245,166,35,0.4)",
          }}
        >
          <GripVertical size={16} color="#0D1B2E" strokeWidth={2.5} />
        </div>
      </motion.div>

      {/* ── Label AVANT ───────────────────────────────────────────── */}
      <motion.div
        className="absolute top-4 left-4 z-10 pointer-events-none"
        animate={{ opacity: pos < 12 ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <span
          className="font-body font-semibold text-xs uppercase tracking-widest
            rounded-lg px-3 py-1.5 backdrop-blur-sm"
          style={{
            background: "rgba(13,27,46,0.75)",
            border:     "1px solid rgba(255,255,255,0.15)",
            color:      "rgba(255,255,255,0.8)",
          }}
        >
          {beforeLabel}
        </span>
      </motion.div>

      {/* ── Label APRÈS ───────────────────────────────────────────── */}
      <motion.div
        className="absolute top-4 right-4 z-10 pointer-events-none"
        animate={{ opacity: pos > 88 ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <span
          className="font-body font-semibold text-xs uppercase tracking-widest
            rounded-lg px-3 py-1.5 backdrop-blur-sm"
          style={{
            background: "rgba(245,166,35,0.18)",
            border:     "1px solid rgba(245,166,35,0.4)",
            color:      "#F5A623",
          }}
        >
          {afterLabel}
        </span>
      </motion.div>

      {/* ── Pourcentage sous le handle ────────────────────────────── */}
      {/* ✅ CORRECTION 5 : x:"-50%" → transform CSS via style standard */}
      <motion.div
        className="absolute z-10 pointer-events-none"
        style={{
          left:      `${pos}%`,
          bottom:    "16px",
          transform: "translateX(-50%)",  // ← CSS standard, pas prop Framer Motion
        }}
        animate={{ opacity: dragging ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <span
          className="font-mono font-bold text-xs rounded-md px-2 py-1"
          style={{ background: "#F5A623", color: "#0D1B2E" }}
        >
          {Math.round(pos)}%
        </span>
      </motion.div>

      {/* ── Hint "Glissez pour comparer" ──────────────────────────── */}
      <AnimatePresence>
        {hint && (
          <motion.div
            className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="flex items-center gap-3 rounded-2xl px-5 py-3 backdrop-blur-md"
              style={{
                background: "rgba(13,27,46,0.85)",
                border:     "1px solid rgba(245,166,35,0.3)",
              }}
              animate={{ x: [0, -8, 8, -6, 6, 0] }}
              transition={{ delay: 0.8, duration: 1.2, ease: "easeInOut" }}
            >
              <ArrowLeftRight size={16} color="#F5A623" />
              <span className="text-white font-body text-sm font-medium">
                Glissez pour comparer
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}