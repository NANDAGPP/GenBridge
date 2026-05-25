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
  const { t } = useLanguage();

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
    <div className="page-shell">
      <Navbar />
      <PageHero badge={t("about_badge")} title={t("about_title")} description={t("about_desc")} />

      <section className="page-section">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 font-display text-2xl font-semibold text-slate-900">
              {t("about_heading_tech")}
            </h2>
            <p className="mb-6 text-base leading-relaxed text-slate-600">{t("about_p1")}</p>
            <p className="mb-8 text-base leading-relaxed text-slate-600">{t("about_p2")}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/?role=volunteer" className="btn btn-primary">{t("about_btn_join")}</Link>
              <Link href="/kontak" className="btn btn-secondary">{t("about_btn_register")}</Link>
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

      <section className="border-y border-slate-800 bg-slate-900 py-16 text-white">
        <div className="page-section !py-0">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-semibold">{t("about_crisis_title")}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">{t("about_crisis_desc")}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {crisisStats.map((stat) => (
              <article key={stat.title} className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 text-center">
                <p className={`text-4xl font-semibold tabular-nums ${stat.color}`}>{stat.value}</p>
                <h3 className="mt-4 font-medium">{stat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{stat.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <h2 className="mb-10 text-center font-display text-2xl font-semibold text-slate-900">
          {t("about_values_title")}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((item) => (
            <article key={item.title} className="ui-card flex flex-col items-center p-8 text-center">
              <div className="icon-box mb-5">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-medium text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
