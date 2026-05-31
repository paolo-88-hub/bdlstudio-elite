import type { Config } from "tailwindcss";

const config: Config = {
  // ─── FICHIERS SCANNÉS PAR TAILWIND ────────────────────────────────────────
  // Tailwind analyse ces fichiers pour générer UNIQUEMENT les classes utilisées
  // Ne supprime aucune ligne sinon des classes CSS disparaîtront en production
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // ─── PALETTE COULEURS BDL STUDIO ────────────────────────────────────────
      colors: {
        // Bleu nuit — couleur principale du fond
        night: {
          DEFAULT: "#0D1B2E", // bg-night          → fond principal
          deep:    "#080F1A", // bg-night-deep      → fond footer / sections très sombres
          light:   "#112240", // bg-night-light     → survols, éléments légèrement plus clairs
          card:    "#0F1E33", // bg-night-card      → fond des cartes / boîtes
          border:  "#1E3A5F", // border-night-border → bordures subtiles
        },

        // Orange BDL — extrait du logo BDLSTUDIO.png
        brand: {
          orange:       "#F5A623", // bg-brand-orange      → CTA, accents, icônes actives
          "orange-dark": "#D4881A", // bg-brand-orange-dark → hover des boutons orange
          "orange-light": "#FFB94A", // bg-brand-orange-light → glow, badges secondaires
        },

        // Aliases courts pour un usage rapide dans le JSX
        // Exemple : className="bg-bdl text-bdl-orange"
        bdl: {
          DEFAULT: "#0D1B2E", // bg-bdl
          orange:  "#F5A623", // text-bdl-orange / bg-bdl-orange
          white:   "#FFFFFF", // text-bdl-white
        },
      },

      // ─── TYPOGRAPHIE ──────────────────────────────────────────────────────
      fontFamily: {
        // Syne : titres géants, headings — font-display
        display: ["'Syne'", "sans-serif"],
        // DM Sans : corps de texte, labels, boutons — font-body
        body:    ["'DM Sans'", "sans-serif"],
        // JetBrains Mono : code, badges techniques, timestamps — font-mono
        mono:    ["'JetBrains Mono'", "monospace"],
      },

      // ─── TAILLES DE POLICE CUSTOM ─────────────────────────────────────────
      fontSize: {
        // Titres héros ultra-larges
        "8xl":  ["6rem",   { lineHeight: "1" }],     // text-8xl  → 96px
        "9xl":  ["8rem",   { lineHeight: "1" }],     // text-9xl  → 128px
        "10xl": ["10rem",  { lineHeight: "0.95" }],  // text-10xl → 160px
        // Petits labels
        "2xs":  ["0.625rem", { lineHeight: "1" }],   // text-2xs  → 10px
      },

      // ─── ESPACEMENT CUSTOM ────────────────────────────────────────────────
      spacing: {
        "18":  "4.5rem",   // gap-18, p-18, etc.
        "88":  "22rem",    // w-88 — largeur sidebar
        "128": "32rem",    // max-w-128
        "144": "36rem",    // max-w-144
      },

      // ─── LARGEURS MAX ─────────────────────────────────────────────────────
      maxWidth: {
        "8xl":  "88rem",   // max-w-8xl  → 1408px
        "9xl":  "96rem",   // max-w-9xl  → 1536px
        "screen-2xl": "1536px",
      },

      // ─── HAUTEURS ─────────────────────────────────────────────────────────
      height: {
        "screen-90": "90vh",  // h-screen-90
        "screen-80": "80vh",  // h-screen-80
      },

      minHeight: {
        "screen-50": "50vh",
      },

      // ─── BORDER RADIUS ────────────────────────────────────────────────────
      borderRadius: {
        "4xl": "2rem",    // rounded-4xl  → grands arrondis pour les sections hero
        "5xl": "2.5rem",  // rounded-5xl  → hero card
      },

      // ─── OPACITÉS CUSTOM ──────────────────────────────────────────────────
      opacity: {
        "3":  "0.03",  // opacity-3  → fonds très subtils
        "7":  "0.07",  // opacity-7
        "15": "0.15",  // opacity-15
        "85": "0.85",  // opacity-85
      },

      // ─── Z-INDEX ──────────────────────────────────────────────────────────
      zIndex: {
        "60":   "60",
        "70":   "70",
        "80":   "80",
        "90":   "90",
        "100":  "100",
        "9999": "9999", // curseur SVG custom → toujours au-dessus de tout
      },

      // ─── BACKGROUNDS ──────────────────────────────────────────────────────
      backgroundImage: {
        // Grille décorative orange subtile (utilisée dans Hero, sections dark)
        "grid-pattern": `
          linear-gradient(rgba(245,166,35,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(245,166,35,0.05) 1px, transparent 1px)
        `,
        // Grille plus visible pour sections intermédiaires
        "grid-pattern-md": `
          linear-gradient(rgba(245,166,35,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(245,166,35,0.08) 1px, transparent 1px)
        `,
        // Gradient orange pour boutons CTA
        "gradient-orange": "linear-gradient(135deg, #F5A623 0%, #FFB94A 100%)",
        // Gradient fond hero (overlay sur la vidéo)
        "gradient-hero": "linear-gradient(to bottom, rgba(13,27,46,0.8), rgba(13,27,46,0.5), #0D1B2E)",
        // Gradient fond de section
        "gradient-section": "linear-gradient(180deg, rgba(245,166,35,0.04) 0%, transparent 100%)",
        // Radial glow orange (orbe de fond)
        "glow-orange": "radial-gradient(circle, rgba(245,166,35,0.12) 0%, transparent 70%)",
        // Gradient card hover
        "gradient-card": "linear-gradient(135deg, rgba(17,34,64,1) 0%, rgba(13,27,46,1) 100%)",
      },

      backgroundSize: {
        "grid":    "60px 60px",   // bg-grid    → taille de la grille standard
        "grid-sm": "30px 30px",   // bg-grid-sm → grille fine
        "grid-lg": "90px 90px",   // bg-grid-lg → grille large
      },

      // ─── BOX SHADOWS ──────────────────────────────────────────────────────
      boxShadow: {
        // Lueur orange — utilisée sur les boutons CTA et éléments importants
        "orange":     "0 0 20px rgba(245,166,35,0.3)",
        "orange-md":  "0 0 30px rgba(245,166,35,0.4)",
        "orange-lg":  "0 0 50px rgba(245,166,35,0.5)",
        "orange-xl":  "0 0 80px rgba(245,166,35,0.6)",
        // Lueur intérieure
        "inner-orange": "inset 0 0 20px rgba(245,166,35,0.1)",
        // Card sombre
        "card":      "0 4px 24px rgba(0,0,0,0.4)",
        "card-lg":   "0 8px 40px rgba(0,0,0,0.5)",
        // Bordure glow
        "border-orange": "0 0 0 1px rgba(245,166,35,0.3), 0 0 20px rgba(245,166,35,0.1)",
      },

      // ─── ANIMATIONS ───────────────────────────────────────────────────────
      animation: {
        // Apparition vers le haut (éléments de la Hero Section)
        "fade-up":   "fadeUp 0.6s ease forwards",
        // Simple fondu
        "fade-in":   "fadeIn 0.4s ease forwards",
        // Fondu vers le bas (menus déroulants)
        "fade-down": "fadeDown 0.3s ease forwards",
        // Pulsation du point orange dans le badge hero
        "pulse-orange": "pulseOrange 2s ease-in-out infinite",
        // Brillance sur les boutons orange (effet shimmer)
        "shimmer":   "shimmer 2s linear infinite",
        // Rotation continue (loader)
        "spin-slow": "spin 3s linear infinite",
        // Rebond vertical (flèche scroll indicator)
        "bounce-y":  "bounceY 1.5s ease-in-out infinite",
        // Glow pulsant sur les éléments en évidence
        "glow":      "glow 2s ease-in-out infinite",
        // Animation de la barre de progression (gaming)
        "progress":  "progress 1.2s ease-out forwards",
        // Flottement léger (badges, cards en avant-plan)
        "float":     "float 3s ease-in-out infinite",
        // Entrée depuis la gauche
        "slide-in-left":  "slideInLeft 0.5s ease forwards",
        // Entrée depuis la droite
        "slide-in-right": "slideInRight 0.5s ease forwards",
      },

      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeDown: {
          "0%":   { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseOrange: {
          "0%, 100%": { opacity: "1",   transform: "scale(1)" },
          "50%":       { opacity: "0.6", transform: "scale(1.2)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        bounceY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":       { transform: "translateY(8px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(245,166,35,0.3)" },
          "50%":       { boxShadow: "0 0 40px rgba(245,166,35,0.6)" },
        },
        progress: {
          "0%":   { width: "0%" },
          "100%": { width: "var(--progress-width, 100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-8px)" },
        },
        slideInLeft: {
          "0%":   { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%":   { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },

      // ─── TRANSITION TIMING ────────────────────────────────────────────────
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
      },

      transitionTimingFunction: {
        // Easing fluide pour les animations Framer Motion style
        "smooth":   "cubic-bezier(0.4, 0, 0.2, 1)",
        "bounce-in": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "ease-out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },

      // ─── ASPECT RATIOS ────────────────────────────────────────────────────
      aspectRatio: {
        "video":    "16 / 9",   // aspect-video  (déjà dans Tailwind mais on le garde explicite)
        "square":   "1 / 1",    // aspect-square
        "portrait": "3 / 4",    // aspect-portrait → photos de profil
        "cinema":   "21 / 9",   // aspect-cinema   → hero vidéo large
        "card":     "4 / 3",    // aspect-card      → cartes portfolio
      },

      // ─── BLUR ─────────────────────────────────────────────────────────────
      blur: {
        "4xl": "72px",  // backdrop-blur-4xl → glassmorphism fort
        "5xl": "96px",
      },

      // ─── SCALE ────────────────────────────────────────────────────────────
      scale: {
        "98":  ".98",
        "102": "1.02",
        "103": "1.03",
      },

      // ─── LINE HEIGHT ──────────────────────────────────────────────────────
      lineHeight: {
        "tighter": "1.05",  // leading-tighter → titres héros très compacts
      },

      // ─── LETTER SPACING ───────────────────────────────────────────────────
      letterSpacing: {
        "ultra": "0.2em",   // tracking-ultra → petits labels uppercase ultra-espacés
        "mega":  "0.3em",   // tracking-mega
      },
    },
  },

  // ─── PLUGINS ──────────────────────────────────────────────────────────────
  // Aucun plugin tiers requis. Les classes custom sont définies ci-dessus.
  // Si tu veux ajouter @tailwindcss/typography pour le blog : npm install @tailwindcss/typography
  // puis décommente la ligne suivante :
  // plugins: [require("@tailwindcss/typography")],
  plugins: [],
};

export default config;