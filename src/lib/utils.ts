import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Fusionne les classes Tailwind sans conflits */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Formate une date ISO en français : "15 octobre 2024" */
export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric", month: "long", year: "numeric",
  }).format(new Date(dateStr));
}

/** Formate une date courte : "15 oct. 2024" */
export function formatDateShort(dateStr: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric", month: "short", year: "numeric",
  }).format(new Date(dateStr));
}

/** Temps relatif : "il y a 3 jours" */
export function timeAgo(dateStr: string): string {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60)      return "à l'instant";
  if (diff < 3600)    return `il y a ${Math.floor(diff / 60)} min`;
  if (diff < 86400)   return `il y a ${Math.floor(diff / 3600)} h`;
  if (diff < 2592000) return `il y a ${Math.floor(diff / 86400)} jours`;
  return `il y a ${Math.floor(diff / 2592000)} mois`;
}

/** Formate un prix : 350000 → "350 000 FCFA" */
export function formatPrice(amount: number, withCurrency = false): string {
  const f = new Intl.NumberFormat("fr-FR").format(amount);
  return withCurrency ? `${f} FCFA` : f;
}

/** Nombre abrégé : 1234 → "1.2k" */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

/** Secondes → "1:15" */
export function formatTimestamp(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Minutes → "1h 30min" */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}min`;
}

/** Tronque un texte : "Bonjour le…" */
export function truncate(text: string, max: number): string {
  return text.length <= max ? text : text.slice(0, max).trimEnd() + "…";
}

/** Slug URL-friendly : "Mon Titre !" → "mon-titre" */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Initiales : "Jean Dupont" → "JD" */
export function getInitials(name: string): string {
  return name.split(" ").map((w) => w[0]?.toUpperCase() ?? "").slice(0, 2).join("");
}

/** Première lettre majuscule */
export function capitalize(text: string): string {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

/** Temps de lecture estimé (200 mots/min) */
export function readTime(content: string): number {
  return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
}

/** Score moyen des 5 critères Review Hub */
export function computeReviewScore(scores: {
  creativity: number; technique: number; originality: number;
  readability: number; impact: number;
}): number {
  return Math.round(
    (scores.creativity + scores.technique + scores.originality +
     scores.readability + scores.impact) / 5
  );
}

/** Label pour un score */
export function getScoreLabel(score: number): string {
  if (score >= 90) return "Exceptionnel";
  if (score >= 80) return "Excellent";
  if (score >= 70) return "Très bien";
  if (score >= 60) return "Bien";
  if (score >= 50) return "Moyen";
  return "À améliorer";
}

/** Couleur hex pour un score */
export function getScoreColor(score: number): string {
  if (score >= 80) return "#10B981";
  if (score >= 60) return "#F5A623";
  return "#EF4444";
}

/** Couleur par catégorie de service */
export function getCategoryColor(cat: string): string {
  const m: Record<string, string> = {
    audiovisuel: "#F5A623",
    design:      "#9F7AEA",
    code:        "#10B981",
    drone:       "#60A5FA",
  };
  return m[cat.toLowerCase()] ?? "#8B9BB4";
}

/** Couleur d'un niveau de cours */
export function getLevelColor(level: string): string {
  const m: Record<string, string> = {
    "débutant":     "#10B981",
    "intermédiaire":"#F5A623",
    "avancé":       "#EF4444",
  };
  return m[level] ?? "#8B9BB4";
}

/** Valide un email */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Clamp valeur entre min et max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** ID unique simple */
export function generateId(prefix = "bdl"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

/** Formate une taille de fichier */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024)      return `${bytes} B`;
  if (bytes < 1_048_576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1_048_576).toFixed(1)} MB`;
}

/** Extension d'un fichier */
export function getFileExtension(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() ?? "";
}

/** Est-ce une vidéo ? */
export function isVideoFile(filename: string): boolean {
  return ["mp4", "mov", "avi", "mkv", "webm"].includes(getFileExtension(filename));
}

/** Est-ce une image ? */
export function isImageFile(filename: string): boolean {
  return ["jpg", "jpeg", "png", "webp", "gif"].includes(getFileExtension(filename));
}

/** hex + opacité → rgba */
export function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Debounce */
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T, delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}

/** URL absolue depuis chemin relatif */
export function buildUrl(path: string): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}
