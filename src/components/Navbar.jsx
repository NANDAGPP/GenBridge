"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X, Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "../utils/useLanguage";

function LogoMark({ className = "w-9 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 44 20" fill="none" aria-hidden="true">
      <path
        d="M8 13 C 12 3, 32 3, 36 13"
        stroke="#1E3A5F"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="8" cy="13" r="5" fill="#C2410C" />
      <circle cx="36" cy="13" r="5" fill="#1E3A5F" />
    </svg>
  );
}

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
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 group select-none">
          <LogoMark />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-tight text-slate-900">
              GenBridge
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-slate-500">
              Connecting Generations
            </span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-slate-100 text-relawan-primary"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-slate-300 transition-colors"
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
            >
              <Globe className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline">{currentLangObj.code}</span>
              <span className="sm:hidden">{currentLangObj.flag}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${langMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-1.5 w-52 rounded-lg border border-slate-200 bg-white py-1 shadow-lg z-50"
              >
                {languages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    role="option"
                    aria-selected={lang === l.code}
                    onClick={() => {
                      changeLanguage(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm text-left transition-colors ${
                      lang === l.code
                        ? "bg-slate-50 text-relawan-primary font-medium"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/?role=volunteer"
            className="hidden lg:inline-flex btn btn-primary text-xs py-2 px-4"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>{t("join_volunteer")}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden rounded-md p-2 text-slate-600 hover:bg-slate-100"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-100 bg-white px-5 py-4 md:px-8">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-md px-3 py-2.5 text-base font-medium ${
                  isActive(link.href) ? "bg-slate-50 text-relawan-primary" : "text-slate-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs font-medium text-slate-500 mb-2">Bahasa</p>
            <div className="flex flex-wrap gap-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    changeLanguage(l.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                    lang === l.code
                      ? "border-relawan-primary bg-slate-50 text-relawan-primary"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  {l.code}
                </button>
              ))}
            </div>
          </div>
          <Link
            href="/?role=volunteer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 flex w-full btn btn-primary justify-center"
          >
            {t("join_volunteer")}
          </Link>
        </div>
      )}
    </header>
  );
}
