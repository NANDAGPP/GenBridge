"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X, Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "../utils/useLanguage";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { lang, changeLanguage, t } = useLanguage();

  const isActive = (path) => pathname === path;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const languages = [
    { code: "ID", name: "Bahasa Indonesia", flag: "🇮🇩" },
    { code: "EN", name: "English", flag: "🇬🇧" },
    { code: "ZH", name: "中文", flag: "🇨🇳" },
    { code: "FR", name: "Français", flag: "🇫🇷" },
    { code: "RU", name: "Русский", flag: "🇷🇺" },
  ];

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/tentang", label: t("about") },
    { href: "/dinding-kebijaksanaan", label: t("wisdom") },
    { href: "/galeri", label: t("gallery") },
    { href: "/dampak", label: t("impact") },
    { href: "/sponsor", label: t("sponsor") },
    { href: "/saran", label: t("suggestions") },
  ];

  return (
    <header className="border-b border-slate-200/50 bg-white/60 backdrop-blur-xl sticky top-0 z-50 px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-500 hover:bg-white/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <Link href="/" className="flex items-center gap-3 group select-none">
        <div className="relative w-11 h-7 flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-[-2deg] duration-500 ease-out">
          <svg className="w-full h-full" viewBox="0 0 44 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D35F2D" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
            </defs>
            <path d="M8 13 C 12 3, 32 3, 36 13" stroke="url(#logoGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <circle cx="8" cy="13" r="5.5" fill="#D35F2D" />
            <circle cx="36" cy="13" r="5.5" fill="#4F46E5" />
          </svg>
        </div>
        <div className="flex flex-col">
          <div className="flex items-baseline leading-none">
            <span className="font-extrabold font-display text-xl tracking-tight text-slate-900">gen</span>
            <span className="font-black font-display text-xl tracking-tight text-relawan-primary">bridge</span>
          </div>
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
            Connecting Generations
          </span>
        </div>
      </Link>

      <nav className="hidden xl:flex items-center gap-1 font-semibold text-sm text-slate-600">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`relative px-3.5 py-2 rounded-lg transition-all duration-300 hover:text-relawan-primary hover:bg-relawan-primary/5 ${
              isActive(link.href) ? "text-relawan-primary font-bold bg-relawan-primary/8" : ""
            }`}
          >
            {link.label}
            {isActive(link.href) && (
              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-relawan-primary rounded-full" />
            )}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setLangMenuOpen(!langMenuOpen)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs md:text-sm font-bold text-slate-700 hover:text-relawan-primary hover:bg-slate-50/80 rounded-full border border-slate-200/60 transition-all select-none backdrop-blur cursor-pointer shadow-sm"
          >
            <Globe className="w-4 h-4 text-relawan-primary" />
            <span className="hidden sm:inline-flex items-center gap-1">
              <span>{currentLangObj.flag}</span>
              <span>{currentLangObj.code}</span>
            </span>
            <span className="sm:hidden">{currentLangObj.flag}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${langMenuOpen ? "rotate-180" : ""}`} />
          </button>
          {langMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-xl py-2 z-50 animate-fade-in divide-y divide-slate-100/50">
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    changeLanguage(l.code);
                    setLangMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left font-semibold hover:bg-relawan-primary/10 hover:text-relawan-primary transition-colors ${
                    lang === l.code ? "text-relawan-primary bg-relawan-primary/10 font-bold" : "text-slate-600"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{l.flag}</span>
                    <span>{l.name}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/?role=volunteer"
          className="hidden lg:flex bg-gradient-to-r from-relawan-primary to-indigo-500 hover:from-relawan-primary-hover hover:to-indigo-600 text-white font-bold text-xs px-5 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-relawan-primary/25 hover:shadow-lg hover:shadow-relawan-primary/30 hover:scale-105 items-center gap-1.5"
        >
          <Heart className="w-3.5 h-3.5 fill-white text-relawan-primary/20" />
          <span>{t("join_volunteer")}</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 text-slate-600 hover:text-relawan-primary hover:bg-slate-50 rounded-xl transition-all cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-[73px] left-0 w-full bg-white border-b border-slate-200 shadow-xl flex flex-col p-6 space-y-4 xl:hidden z-40">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`font-semibold text-base py-2 border-b border-slate-50 ${
                isActive(link.href) ? "text-relawan-primary font-bold" : "text-slate-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/?role=volunteer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full bg-relawan-primary text-white font-bold text-center py-3 rounded-2xl flex items-center justify-center gap-2"
          >
            <Heart className="w-4 h-4 fill-white text-relawan-primary/20" />
            <span>{t("join_volunteer")}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
