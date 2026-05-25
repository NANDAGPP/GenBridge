"use client";

import { useLanguage } from "../utils/useLanguage";

export default function PageFooter() {
  const { t } = useLanguage();
  return (
    <footer className="bg-slate-950 text-slate-600 text-center py-8 text-sm font-semibold border-t border-slate-900 mt-auto">
      {t("footer_text")}
    </footer>
  );
}
