"use client";

import { useState, useCallback } from "react";
import { useDropzone, type Accept } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, CheckCircle, Film, ImageIcon, X } from "lucide-react";
import { formatFileSize } from "@/lib/utils";

interface Props {
  onFileAccepted: (file: File) => void;
  accept?:        "video" | "image" | "both";
}

type Status = "idle" | "loading" | "success";

export function DropZone({ onFileAccepted, accept = "both" }: Props) {
  const [status,   setStatus]   = useState<Status>("idle");
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");

  // ✅ CORRECTION : type Accept explicite — pas d'undefined dans les valeurs
  const acceptedTypes: Accept =
    accept === "video"
      ? { "video/*": [".mp4", ".mov", ".avi"] }
      : accept === "image"
      ? { "image/*": [".jpg", ".jpeg", ".png", ".webp"] }
      : { "video/*": [".mp4", ".mov", ".avi"], "image/*": [".jpg", ".jpeg", ".png", ".webp"] };

  const onDrop = useCallback((accepted: File[]) => {
    if (!accepted[0]) return;
    const f = accepted[0];
    setFileName(f.name);
    setFileSize(formatFileSize(f.size));
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      onFileAccepted(f);
    }, 1800);
  }, [onFileAccepted]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedTypes,
    maxFiles: 1,
  });

  const reset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStatus("idle");
    setFileName("");
    setFileSize("");
  };

  return (
    <div
      {...getRootProps()}
      className="relative border-2 border-dashed rounded-2xl p-10 transition-all duration-300 overflow-hidden"
      style={{
        borderColor: isDragActive ? "#F5A623" : "rgba(255,255,255,0.15)",
        background:  isDragActive ? "rgba(245,166,35,0.05)" : "rgba(255,255,255,0.02)",
        cursor: "pointer",
      }}
    >
      <input {...getInputProps()} />

      {/* Grille animée en drag */}
      <div
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: isDragActive ? 0.3 : 0,
          backgroundImage: `
            linear-gradient(rgba(245,166,35,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,166,35,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
      />

      <AnimatePresence mode="wait">

        {/* ── Idle ────────────────────────────────────────────────── */}
        {status === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <motion.div
              animate={isDragActive ? { scale: 1.2, rotate: 10 } : { scale: 1 }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.25)" }}
            >
              <Upload size={28} color="#F5A623" />
            </motion.div>
            <div>
              <p className="text-white font-body font-semibold text-base">
                {isDragActive
                  ? "Déposez votre fichier ici"
                  : "Glissez-déposez ou cliquez pour uploader"}
              </p>
              <p className="text-white/35 text-sm font-body mt-1">
                {accept === "video" && "MP4, MOV, AVI — max 500MB"}
                {accept === "image" && "JPG, PNG, WEBP — max 50MB"}
                {accept === "both"  && "Vidéo ou image — MP4, MOV, JPG, PNG"}
              </p>
            </div>
            <div className="flex gap-3 mt-1">
              {(accept === "video" || accept === "both") && (
                <span className="flex items-center gap-1.5 text-xs text-white/35
                  border border-white/10 rounded-full px-3 py-1.5">
                  <Film size={12} /> Vidéo
                </span>
              )}
              {(accept === "image" || accept === "both") && (
                <span className="flex items-center gap-1.5 text-xs text-white/35
                  border border-white/10 rounded-full px-3 py-1.5">
                  <ImageIcon size={12} /> Image
                </span>
              )}
            </div>
          </motion.div>
        )}

        {/* ── Loading ──────────────────────────────────────────────── */}
        {status === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative w-16 h-16">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-[#F5A623]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                style={{ borderTopColor: "#F5A623" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Upload size={20} color="#F5A623" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-white/60 font-body text-sm">Analyse en cours…</p>
              <p className="text-[#F5A623] font-body text-sm font-semibold mt-1">{fileName}</p>
            </div>
          </motion.div>
        )}

        {/* ── Success ──────────────────────────────────────────────── */}
        {status === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10 }}
            >
              <CheckCircle size={48} color="#F5A623" />
            </motion.div>
            <div className="text-center">
              <p className="text-white font-body font-semibold">Fichier chargé avec succès !</p>
              <p className="text-white/35 text-sm font-body mt-1">{fileName} · {fileSize}</p>
            </div>
            <button
              onClick={reset}
              className="flex items-center gap-1.5 text-[#F5A623] text-sm font-body hover:underline"
            >
              <X size={13} /> Changer de fichier
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}