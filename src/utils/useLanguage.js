"use client";

import { useState, useEffect } from "react";
import { translations } from "./translations";

export function useLanguage() {
  const [lang, setLang] = useState("ID");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("genbridge_selected_language");
      if (stored && translations[stored]) {
        setTimeout(() => {
          setLang(stored);
        }, 0);
      }

      const handleLanguageChange = () => {
        const current = localStorage.getItem("genbridge_selected_language") || "ID";
        setTimeout(() => {
          setLang(current);
        }, 0);
      };

      window.addEventListener("languageChange", handleLanguageChange);
      return () => {
        window.removeEventListener("languageChange", handleLanguageChange);
      };
    }
  }, []);

  const changeLanguage = (newLang) => {
    if (translations[newLang]) {
      localStorage.setItem("genbridge_selected_language", newLang);
      setLang(newLang);
      window.dispatchEvent(new Event("languageChange"));
    }
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations["ID"]?.[key] || key;
  };

  return { lang, changeLanguage, t };
}
