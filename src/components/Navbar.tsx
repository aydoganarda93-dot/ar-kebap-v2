"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import UserDrawer from "./UserDrawer";

const navLinks = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Lezzetler", href: "#lezzetler" },
  { label: "Sadakat Kulübü", href: "#sadakat" },
  { label: "Hakkımızda", href: "#hikaye" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled
            ? "glass border-b border-bakir/20 shadow-lg shadow-black/20"
            : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="relative w-[60px] h-[60px] sm:w-[80px] sm:h-[80px]">
                <Image
                  src="/images/logo.png"
                  alt="Es Ar Kebap Logo"
                  fill
                  className="object-contain transition-transform duration-500 ease-apple group-hover:scale-105"
                  sizes="(max-width: 640px) 60px, 80px"
                  priority
                />
              </div>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-cream/70 hover:text-bakir transition-colors duration-300 font-medium relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-bakir transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              <button
                onClick={() => setDrawerOpen(true)}
                className="text-sm font-semibold text-cream bg-surface-light/80 border border-white/10 px-5 py-2.5 rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 ease-apple flex items-center gap-2 group backdrop-blur-md"
              >
                <svg className="w-4 h-4 text-bakir group-hover:text-bakir-light transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                Giriş Yap
              </button>
              <a
                href="https://wa.me/905377782121?text=Merhaba%2C%20rezervasyon%20yapmak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-5 py-2.5 bg-bakir/10 border border-bakir/40 hover:bg-bakir/20 hover:border-bakir rounded-full text-bakir text-sm font-semibold transition-all duration-300"
              >
                Rezervasyon
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center"
              aria-label="Menüyü aç"
            >
              <span
                className={`block absolute h-0.5 w-6 bg-cream transition-all duration-300 ${mobileOpen ? "rotate-45" : "-translate-y-2"
                  }`}
              />
              <span
                className={`block absolute h-0.5 w-6 bg-cream transition-all duration-300 ${mobileOpen ? "opacity-0" : "opacity-100"
                  }`}
              />
              <span
                className={`block absolute h-0.5 w-6 bg-cream transition-all duration-300 ${mobileOpen ? "-rotate-45" : "translate-y-2"
                  }`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-surface-dark/98 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.08 }}
                  className="text-2xl font-heading text-cream hover:text-bakir transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                onClick={() => {
                  setMobileOpen(false);
                  setTimeout(() => setDrawerOpen(true), 300);
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-2 flex items-center gap-2 text-xl font-heading text-bakir hover:text-bakir-light"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                Giriş Yap
              </motion.button>
              <motion.a
                href="https://wa.me/905377782121?text=Merhaba%2C%20rezervasyon%20yapmak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 px-8 py-3 bg-bakir text-surface-dark rounded-full text-lg font-semibold hover:bg-bakir-light transition-colors duration-300"
              >
                Rezervasyon Yap
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <UserDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
