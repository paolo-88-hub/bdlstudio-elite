"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Accueil",     href: "/" },
  { label: "Services",    href: "/services" },
  { label: "Portfolio",   href: "/#portfolio" },
  { label: "E-Learning",  href: "/e-learning" },
  { label: "Blog",        href: "/blog" },
  { label: "Partenaires", href: "/partenaires" },
  { label: "À propos",    href: "/a-propos" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[#0D1B2E]/92 backdrop-blur-xl border-b border-white/8"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo BDL Studio */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <Image
            src="/images/BDLSTUDIO.png"
            alt="BDL Studio"
            width={130}
            height={48}
            className="object-contain h-12 w-auto"
            priority
          />
        </Link>

        {/* Nav desktop */}
        <nav className="hidden lg:flex items-center gap-7">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-body font-medium transition-colors duration-200 relative group",
                  active ? "text-[#F5A623]" : "text-white/60 hover:text-white"
                )}
              >
                {link.label}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-px bg-[#F5A623] transition-all duration-300",
                  active ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            );
          })}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden lg:flex items-center gap-2 bg-[#F5A623] text-[#0D1B2E]
              px-5 py-2.5 rounded-xl font-body font-bold text-sm
              hover:bg-[#FFB94A] transition-all duration-200
              hover:shadow-[0_0_28px_rgba(245,166,35,0.45)]"
          >
            Nous contacter
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="lg:hidden text-white p-2"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#0D1B2E]/97 backdrop-blur-xl border-t border-white/8"
          >
            <nav className="flex flex-col py-6 px-6 gap-1">
              <div className="flex items-center mb-4 pb-4 border-b border-white/10">
                <Image
                  src="/images/BDLSTUDIO.png"
                  alt="BDL Studio"
                  width={110}
                  height={40}
                  className="object-contain h-10 w-auto"
                />
              </div>
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/75 hover:text-[#F5A623] font-body font-medium
                    py-3 border-b border-white/5 transition-colors text-base"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="bg-[#F5A623] text-[#0D1B2E] px-5 py-3.5 rounded-xl
                  font-body font-bold text-center mt-4 hover:bg-[#FFB94A] transition-all"
              >
                Nous contacter
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}