"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { useLanguage } from "../../utils/useLanguage";
import { HeartHandshake, Smile, Globe } from "lucide-react";

export default function TentangPage() {
  const { t, lang } = useLanguage();

  const crisisStats = [
    { value: t("about_crisis_stat1_val"), title: t("about_crisis_stat1_title"), desc: t("about_crisis_stat1_desc"), color: "text-lansia-primary" },
    { value: t("about_crisis_stat2_val"), title: t("about_crisis_stat2_title"), desc: t("about_crisis_stat2_desc"), color: "text-relawan-primary" },
    { value: t("about_crisis_stat3_val"), title: t("about_crisis_stat3_title"), desc: t("about_crisis_stat3_desc"), color: "text-relawan-accent" },
  ];

  const values = [
    { icon: HeartHandshake, title: t("about_val1_title"), desc: t("about_val1_desc") },
    { icon: Smile, title: t("about_val2_title"), desc: t("about_val2_desc") },
    { icon: Globe, title: t("about_val3_title"), desc: t("about_val3_desc") },
  ];

  return (
    <div className="min-h-screen bg-relawan-bg flex flex-col font-sans selection:bg-relawan-primary selection:text-white">
      <title>{lang === "ID" ? "Tentang Kami - GenBridge" : "About Us - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("about_badge")} title={t("about_title")} description={t("about_desc")} />

      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 font-display mb-6">{t("about_heading_tech")}</h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6">{t("about_p1")}</p>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8">{t("about_p2")}</p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/?role=volunteer" className="bg-relawan-primary hover:bg-relawan-primary-hover text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all text-sm">{t("about_btn_join")}</Link>
              <Link href="/kontak" className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-6 py-3 rounded-xl border border-slate-300 shadow-sm transition-all text-sm">{t("about_btn_register")}</Link>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/community_hand.png"
              alt="Ilustrasi tangan pemuda dan lansia saling menggenggam"
              width={380}
              height={380}
              className="max-w-md w-full object-contain"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white py-16 px-6 md:px-12 border-t border-b border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold font-display">{t("about_crisis_title")}</h2>
            <p className="text-slate-400 mt-2 max-w-xl mx-auto">{t("about_crisis_desc")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {crisisStats.map((stat) => (
              <div key={stat.title} className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl text-center">
                <span className={`text-5xl font-black font-display ${stat.color}`}>{stat.value}</span>
                <h3 className="text-xl font-bold mt-4">{stat.title}</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <h2 className="text-center font-display font-extrabold text-3xl text-slate-900 mb-12">{t("about_values_title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((item) => (
            <div key={item.title} className="bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-relawan-primary/10 flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-relawan-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
