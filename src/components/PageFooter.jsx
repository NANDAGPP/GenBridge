"use client";

import { useLanguage } from "../utils/useLanguage";

export default function PageFooter() {
  const { t } = useLanguage();
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-900 py-8 text-center text-sm text-slate-500">
      {t("footer_text")}
    </footer>
  );
}
