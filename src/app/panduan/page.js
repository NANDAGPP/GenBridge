"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { useLanguage } from "../../utils/useLanguage";
import { HelpCircle, Info, Smile, ShieldCheck, Compass, UserRound } from "lucide-react";

export default function PanduanPage() {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState("volunteer"); // volunteer, elder
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: t("guide_faq_q1"),
      a: t("guide_faq_a1")
    },
    {
      q: t("guide_faq_q2"),
      a: t("guide_faq_a2")
    },
    {
      q: t("guide_faq_q3"),
      a: t("guide_faq_a3")
    },
    {
      q: t("guide_faq_q4"),
      a: t("guide_faq_a4")
    },
    {
      q: t("guide_faq_q5"),
      a: t("guide_faq_a5")
    }
  ];

  const stepClass = "ui-card flex gap-4 p-4";
  const stepNumClass = "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold";

  return (
    <div className="page-shell">
      <title>{lang === "ID" ? "Panduan Pengguna - GenBridge" : "User Guide - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("guide_badge")} title={t("guide_title")} description={t("guide_desc")} />

      <section className="page-section">
        <div className="mx-auto mb-10 flex max-w-md justify-center">
          <div className="tab-group w-full max-w-md">
            <button
              type="button"
              onClick={() => setActiveTab("volunteer")}
              data-active={activeTab === "volunteer"}
              className="tab-btn flex items-center justify-center gap-2"
            >
              <Compass className="h-4 w-4" />
              {t("guide_tab_volunteer")}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("elder")}
              data-active={activeTab === "elder"}
              className="tab-btn tab-btn-warm flex items-center justify-center gap-2"
            >
              <Smile className="h-4 w-4" />
              {t("guide_tab_elder")}
            </button>
          </div>
        </div>

        <div className="ui-card p-8 md:p-10">
          {activeTab === "volunteer" ? (
            /* VOLUNTEER GUIDE */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-slate-900">
                  <Compass className="h-6 w-6 text-relawan-primary" />
                  {t("guide_v_title")}
                </h2>
                
                <p className="text-sm leading-relaxed text-slate-600">
                  {t("guide_v_desc")}
                </p>

                {/* Steps List */}
                <div className="space-y-4">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={stepClass}>
                      <div className={`${stepNumClass} bg-slate-100 text-relawan-primary`}>{n}</div>
                      <div>
                        <h4 className="text-sm font-medium text-slate-900">{t(`guide_v_s${n}_title`)}</h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{t(`guide_v_s${n}_desc`)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-relawan-primary" />
                  <p><span className="font-medium">{t("guide_v_tip_title")}</span> {t("guide_v_tip_desc")}</p>
                </div>
              </div>

              {/* Illustration Sisi Kanan */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full aspect-square flex items-center justify-center max-w-sm">
                  <Image
                    src="/volunteer_guide.png"
                    alt="Panduan Relawan GenBridge"
                    width={320}
                    height={320}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* ELDER/STAFF GUIDE */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-slate-900">
                  <UserRound className="h-6 w-6 text-lansia-primary" />
                  {t("guide_e_title")}
                </h2>
                
                <p className="text-sm leading-relaxed text-slate-600">
                  {t("guide_e_desc")}
                </p>

                {/* Steps List */}
                <div className="space-y-4">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className={stepClass}>
                      <div className={`${stepNumClass} bg-orange-50 text-lansia-primary`}>{n}</div>
                      <div>
                        <h4 className="text-sm font-medium text-slate-900">{t(`guide_e_s${n}_title`)}</h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{t(`guide_e_s${n}_desc`)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 rounded-lg border border-orange-200 bg-orange-50/60 p-4 text-sm text-slate-800">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-lansia-primary" />
                  <p><span className="font-medium">{t("guide_e_tip_title")}</span> {t("guide_e_tip_desc")}</p>
                </div>
              </div>

              {/* Illustration Sisi Kanan */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full aspect-square flex items-center justify-center max-w-sm">
                  <Image
                    src="/elderly_guide.png"
                    alt="Panduan Lansia GenBridge"
                    width={320}
                    height={320}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-2xl px-6 md:px-10">
          <div className="mb-10 text-center">
            <HelpCircle className="mx-auto h-8 w-8 text-relawan-primary" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-slate-900">{t("guide_faq_title")}</h2>
            <p className="mt-2 text-sm text-slate-600">{t("guide_faq_desc")}</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="ui-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-medium text-slate-900 hover:bg-slate-50"
                  >
                    <span>{faq.q}</span>
                    <span className="text-relawan-primary">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-0 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
