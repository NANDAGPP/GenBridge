"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { useLanguage } from "../../utils/useLanguage";
import { Smile, Clock, Users, HeartHandshake, ShieldCheck, Heart, MapPin } from "lucide-react";

// Data Mitra Panti di Indonesia berdasarkan Kota
const CITY_PARTNERS = {
  jakarta: {
    city: "DKI Jakarta",
    pantises: ["Panti Tresna Werdha Mulia", "Panti Sosial Karya Kasih"],
    tablets: 18,
    activeElders: 42,
    minutes: 680,
    coordinates: { x: "28%", y: "65%" }
  },
  bandung: {
    city: "Bandung, Jawa Barat",
    pantises: ["Panti Wreda Harapan Kita", "Panti Jompo Asih Asuhan"],
    tablets: 12,
    activeElders: 28,
    minutes: 420,
    coordinates: { x: "32%", y: "68%" }
  },
  semarang: {
    city: "Semarang, Jawa Tengah",
    pantises: ["Panti Sosial Wana Wreda", "Panti Wreda Sahabat Sejati"],
    tablets: 10,
    activeElders: 22,
    minutes: 310,
    coordinates: { x: "42%", y: "69%" }
  },
  surabaya: {
    city: "Surabaya, Jawa Timur",
    pantises: ["Panti Wreda Karya Kasih", "Panti Wreda Hening Sari"],
    tablets: 15,
    activeElders: 35,
    minutes: 540,
    coordinates: { x: "50%", y: "70%" }
  },
  medan: {
    city: "Medan, Sumatera Utara",
    pantises: ["Panti Tresna Werdha Abdi", "Panti Jompo Bukit Harapan"],
    tablets: 8,
    activeElders: 19,
    minutes: 190,
    coordinates: { x: "12%", y: "30%" }
  },
  makassar: {
    city: "Makassar, Sulawesi Selatan",
    pantises: ["Panti Wreda Tresna Baji Minasa"],
    tablets: 6,
    activeElders: 14,
    minutes: 120,
    coordinates: { x: "68%", y: "55%" }
  }
};

export default function DampakSosialPage() {
  const { t, lang } = useLanguage();
  const [stats, setStats] = useState({
    stressedRelieved: 48,
    elderHappy: 62,
    totalCalls: 110,
    totalMinutes: 1420
  });

  const [selectedCity, setSelectedCity] = useState("jakarta");

  // Sinkronkan data dari localStorage saat load halaman
  useEffect(() => {
    try {
      const storedStats = localStorage.getItem("jembatan_generasi_mood_stats");
      const storedMinutes = localStorage.getItem("jembatan_generasi_total_minutes");
      
      let baseCalls = 110;
      let baseStressed = 48;
      let baseHappy = 62;
      let baseMinutes = 1420;

      if (storedStats) {
        const parsed = JSON.parse(storedStats);
        baseCalls += (parsed.stressedRelieved || 0) + (parsed.stressedSame || 0) + (parsed.elderHappy || 0) + (parsed.elderBored || 0);
        baseStressed += (parsed.stressedRelieved || 0);
        baseHappy += (parsed.elderHappy || 0);
      }

      if (storedMinutes) {
        baseMinutes += parseInt(storedMinutes, 10);
      }

      setTimeout(() => {
        setStats({
          stressedRelieved: baseStressed,
          elderHappy: baseHappy,
          totalCalls: baseCalls,
          totalMinutes: baseMinutes
        });
      }, 0);
    } catch (e) {
      console.error("Gagal meload mood tracker stats", e);
    }
  }, []);

  const getTranslatedCityPartner = (key) => {
    const data = CITY_PARTNERS[key];
    if (!data) return null;

    let city = data.city;
    let pantises = [...data.pantises];

    if (key === "jakarta") {
      city = {
        ID: "DKI Jakarta",
        EN: "DKI Jakarta",
        ZH: "雅加达特区",
        FR: "DKI Jakarta",
        RU: "Джакарта"
      }[lang] || data.city;
      pantises = {
        ID: ["Panti Tresna Werdha Mulia", "Panti Sosial Karya Kasih"],
        EN: ["Tresna Werdha Mulia Nursing Home", "Karya Kasih Social Home"],
        ZH: ["特雷斯纳·维尔达·穆里亚敬老院", "卡里亚·卡西社会福利院"],
        FR: ["Foyer de soins Tresna Werdha Mulia", "Foyer social Karya Kasih"],
        RU: ["Дом престарелых Тресна Вердха Мулия", "Социальный приют Карья Каси"]
      }[lang] || data.pantises;
    } else if (key === "bandung") {
      city = {
        ID: "Bandung, Jawa Barat",
        EN: "Bandung, West Java",
        ZH: "万隆，西爪哇",
        FR: "Bandung, Java occidental",
        RU: "Бандунг, Западная Ява"
      }[lang] || data.city;
      pantises = {
        ID: ["Panti Wreda Harapan Kita", "Panti Jompo Asih Asuhan"],
        EN: ["Harapan Kita Seniors Home", "Asih Asuhan Care Home"],
        ZH: ["我们的希望敬老院", "阿西阿苏汉疗养院"],
        FR: ["Foyer pour aînés Harapan Kita", "Maison de soins Asih Asuhan"],
        RU: ["Дом престарелых Харапан Кита", "Дом ухода Асих Асухан"]
      }[lang] || data.pantises;
    } else if (key === "semarang") {
      city = {
        ID: "Semarang, Jawa Tengah",
        EN: "Semarang, Central Java",
        ZH: "三宝垄，中爪哇",
        FR: "Semarang, Java central",
        RU: "Семаранг, Центральная Ява"
      }[lang] || data.city;
      pantises = {
        ID: ["Panti Sosial Wana Wreda", "Panti Wreda Sahabat Sejati"],
        EN: ["Wana Wreda Social Home", "Sahabat Sejati Seniors Home"],
        ZH: ["瓦纳·维雷达社会福利院", "真朋友敬老院"],
        FR: ["Foyer social Wana Wreda", "Foyer pour aînés Sahabat Sejati"],
        RU: ["Социальный приют Вана Вреда", "Дом престарелых Сахабат Седжати"]
      }[lang] || data.pantises;
    } else if (key === "surabaya") {
      city = {
        ID: "Surabaya, Jawa Timur",
        EN: "Surabaya, East Java",
        ZH: "泗水，东爪哇",
        FR: "Surabaya, Java oriental",
        RU: "Сурабая, Восточная Ява"
      }[lang] || data.city;
      pantises = {
        ID: ["Panti Wreda Karya Kasih", "Panti Wreda Hening Sari"],
        EN: ["Karya Kasih Seniors Home", "Hening Sari Care Home"],
        ZH: ["卡里亚·卡西敬老院", "赫宁·萨里疗养院"],
        FR: ["Foyer pour aînés Karya Kasih", "Maison de soins Hening Sari"],
        RU: ["Дом престарелых Карья Каси", "Дом ухода Хенинг Сари"]
      }[lang] || data.pantises;
    } else if (key === "medan") {
      city = {
        ID: "Medan, Sumatera Utara",
        EN: "Medan, North Sumatra",
        ZH: "棉兰，北苏门答腊",
        FR: "Medan, Sumatra du Nord",
        RU: "Медан, Северная Суматра"
      }[lang] || data.city;
      pantises = {
        ID: ["Panti Tresna Werdha Abdi", "Panti Jompo Bukit Harapan"],
        EN: ["Tresna Werdha Abdi Care Home", "Bukit Harapan Seniors Home"],
        ZH: ["特雷斯纳·维尔达·阿布迪疗养院", "希望之丘敬老院"],
        FR: ["Maison de soins Tresna Werdha Abdi", "Foyer pour aînés Bukit Harapan"],
        RU: ["Дом ухода Тресна Вердха Абди", "Дом престарелых Букит Харапан"]
      }[lang] || data.pantises;
    } else if (key === "makassar") {
      city = {
        ID: "Makassar, Sulawesi Selatan",
        EN: "Makassar, South Sulawesi",
        ZH: "望加锡，南苏拉威西",
        FR: "Makassar, Sulawesi du Sud",
        RU: "Макассар, Южный Сулавеси"
      }[lang] || data.city;
      pantises = {
        ID: ["Panti Wreda Tresna Baji Minasa"],
        EN: ["Tresna Baji Minasa Care Home"],
        ZH: ["特雷斯纳·巴吉·米纳萨疗养院"],
        FR: ["Maison de soins Tresna Baji Minasa"],
        RU: ["Дом ухода Тресna Баджи Минаса"]
      }[lang] || data.pantises;
    }

    return {
      ...data,
      city,
      pantises
    };
  };

  const activePartner = getTranslatedCityPartner(selectedCity);

  return (
    <div className="min-h-screen bg-relawan-bg flex flex-col font-sans selection:bg-relawan-primary selection:text-white">
      <title>{lang === "ID" ? "Dampak Sosial - GenBridge" : "Social Impact - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("impact_badge")} title={t("impact_title")} description={t("impact_desc")} />

      <main className="page-section flex-grow space-y-12">
        
        {/* Metric Cards Row */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="ui-card flex items-center gap-4 p-6">
            <div className="w-14 h-14 bg-amber-50 border border-amber-100 rounded-2xl flex items-center justify-center text-lansia-primary flex-shrink-0">
              <Smile className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">{t("impact_smile")}</p>
              <h3 className="mt-0.5 text-2xl font-semibold tabular-nums text-slate-900">{stats.elderHappy} {t("impact_people_unit")}</h3>
              <p className="text-[10px] text-emerald-600 font-bold mt-0.5">{t("impact_smile_desc")}</p>
            </div>
          </div>

          <div className="ui-card flex items-center gap-4 p-6">
            <div className="w-14 h-14 bg-relawan-primary/10 border border-relawan-primary/20 rounded-2xl flex items-center justify-center text-relawan-primary flex-shrink-0">
              <Heart className="w-7 h-7 text-relawan-primary fill-relawan-primary/20" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">{t("impact_relieved")}</p>
              <h3 className="mt-0.5 text-2xl font-semibold tabular-nums text-slate-900">{stats.stressedRelieved} {t("impact_people_unit")}</h3>
              <p className="text-[10px] text-relawan-primary font-bold mt-0.5">{t("impact_relieved_desc")}</p>
            </div>
          </div>

          <div className="ui-card flex items-center gap-4 p-6">
            <div className="w-14 h-14 bg-slate-100 border border-slate-200 rounded-2xl flex items-center justify-center text-slate-700 flex-shrink-0">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">{t("impact_minutes")}</p>
              <h3 className="mt-0.5 text-2xl font-semibold tabular-nums text-slate-900">{stats.totalMinutes} {t("impact_minute_unit")}</h3>
              <p className="text-[10px] text-slate-500 font-bold mt-0.5">{t("impact_minutes_desc")}</p>
            </div>
          </div>

          <div className="ui-card flex items-center gap-4 p-6">
            <div className="w-14 h-14 bg-relawan-accent/10 border border-relawan-accent/20 rounded-2xl flex items-center justify-center text-relawan-accent flex-shrink-0">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">{t("impact_calls")}</p>
              <h3 className="mt-0.5 text-2xl font-semibold tabular-nums text-slate-900">{stats.totalCalls} {t("impact_minute_unit").toLowerCase() === "min" ? "Calls" : "Sesi"}</h3>
              <p className="text-[10px] text-relawan-accent font-bold mt-0.5">{t("impact_calls_desc")}</p>
            </div>
          </div>
        </section>

        {/* Visual Charts Section (No ChartJS, Premium CSS only) */}
        <section className="ui-card grid grid-cols-1 items-center gap-12 p-8 md:p-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-semibold text-slate-900">
              {t("impact_chart_title")}
            </h3>
            <p className="text-slate-655 font-semibold text-xs leading-relaxed text-justify">
              {t("impact_chart_desc")}
            </p>

            {/* CSS Progress Bar Chart */}
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-extrabold text-slate-800">
                  <span>{t("impact_chart_lbl1")}</span>
                  <span className="font-semibold text-lansia-primary">94%</span>
                </div>
                <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/85">
                  <div className="h-full bg-grad-lansia rounded-full" style={{ width: "94%" }}></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-extrabold text-slate-800">
                  <span>{t("impact_chart_lbl2")}</span>
                  <span className="font-semibold text-relawan-primary">88%</span>
                </div>
                <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/85">
                  <div className="h-full bg-grad-relawan rounded-full" style={{ width: "88%" }}></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-extrabold text-slate-800">
                  <span>{t("impact_chart_lbl3")}</span>
                  <span className="font-semibold text-slate-600">97%</span>
                </div>
                <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/85">
                  <div className="h-full bg-grad-curhat rounded-full" style={{ width: "97%" }}></div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex gap-3 text-slate-650 items-start">
              <ShieldCheck className="w-5 h-5 text-relawan-primary mt-0.5 flex-shrink-0" />
              <div className="text-xs leading-relaxed font-semibold">
                <span className="font-bold">{t("impact_privacy_title")}</span> {t("impact_privacy_desc")}
              </div>
            </div>
          </div>

          {/* Social Enterprise Framework Banner */}
          <div className="rounded-2xl bg-relawan-primary p-8 md:p-10 space-y-6 text-white shadow-md">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 blur-2xl"></div>
            
            <span className="bg-white/10 text-white border border-white/20 text-[10px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block">
              {t("impact_model_badge")}
            </span>

            <h4 className="text-2xl font-semibold font-display leading-tight">
              {t("impact_model_title")}
            </h4>

            <p className="text-slate-200 text-xs leading-relaxed font-medium">
              {t("impact_model_desc")}
            </p>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex gap-3">
                <span className="text-emerald-300 font-bold text-sm">✓</span>
                <p className="text-xs text-slate-100 font-semibold"><span className="text-white font-semibold">{t("impact_model_b1_title")}</span>: {t("impact_model_b1_desc")}</p>
              </div>
              <div className="flex gap-3">
                <span className="text-emerald-300 font-bold text-sm">✓</span>
                <p className="text-xs text-slate-100 font-semibold"><span className="text-white font-semibold">{t("impact_model_b2_title")}</span>: {t("impact_model_b2_desc")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Indonesia Map Section */}
        <section className="ui-card space-y-10 p-8 md:p-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="font-display text-2xl font-semibold text-slate-900 md:text-3xl">
              {t("impact_map_title")}
            </h3>
            <p className="text-slate-500 text-xs font-semibold">
              {t("impact_map_desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* PETA KEPULAUAN INDONESIA (Interactive SVG Canvas representation) */}
            <div className="lg:col-span-8 relative aspect-[2/1] bg-slate-950 border border-slate-900 rounded-2xl p-4 flex items-center justify-center overflow-hidden shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-35"></div>
              
              {/* Fallback Vector Map representing Indonesia */}
              <svg className="w-full h-full opacity-60 pointer-events-none" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Sumatera */}
                <path d="M50 80 L180 200 L220 220 L150 250 L100 190 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
                {/* Jawa */}
                <path d="M220 260 L450 280 L520 285 L520 295 L220 285 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
                {/* Kalimantan */}
                <path d="M300 90 L400 80 L440 140 L410 200 L320 200 L290 140 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
                {/* Sulawesi */}
                <path d="M530 110 L580 100 L590 130 L550 160 L570 200 L530 190 L520 150 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
                {/* Bali & Nusa Tenggara */}
                <path d="M530 290 L580 292 L680 290 L685 298 L530 298 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
                {/* Papua */}
                <path d="M700 150 L770 160 L780 250 L700 240 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
              </svg>

              {/* Interactive City Pins */}
              {Object.entries(CITY_PARTNERS).map(([key, partner]) => {
                const isSelected = selectedCity === key;
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedCity(key)}
                    style={{ left: partner.coordinates.x, top: partner.coordinates.y }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer"
                  >
                    <div className="relative">
                      {/* Pulse effect */}
                      <span className={`absolute -inset-2.5 rounded-full bg-relawan-accent opacity-60 animate-ping ${
                        isSelected ? "scale-120 bg-lansia-primary" : "group-hover:bg-relawan-accent/80"
                      }`}></span>
                      <MapPin className={`w-6 h-6 relative z-10 drop-shadow transition-transform duration-300 group-hover:scale-110 ${
                        isSelected ? "text-lansia-primary fill-orange-100" : "text-relawan-accent fill-emerald-100"
                      }`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* DETAIL KOTA MITRA (4/12 cols) */}
            {activePartner && (
              <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
                <div>
                  <span className="section-eyebrow text-[9px]">
                    {t("impact_detail_badge")}
                  </span>
                  <h4 className="text-xl font-semibold text-slate-900 mt-2 font-display">{activePartner.city}</h4>
                </div>

                <div className="space-y-3.5 border-t border-b border-slate-200 py-4 font-semibold text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t("impact_detail_tablets")}</span>
                    <span className="text-relawan-primary font-bold">{activePartner.tablets} {t("impact_device_unit")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t("impact_detail_active")}</span>
                    <span className="text-lansia-primary font-bold">{activePartner.activeElders} {t("impact_people_unit")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t("impact_detail_log")}</span>
                    <span className="text-slate-600 font-bold">{activePartner.minutes} {t("impact_minute_unit")}</span>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">{t("impact_detail_list")}</p>
                  <ul className="mt-2 space-y-1.5">
                    {activePartner.pantises.map((panti, idx) => (
                      <li key={idx} className="flex gap-2 text-xs font-bold text-slate-800 items-start">
                        <span className="text-emerald-500">✓</span>
                        <span>{panti}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Footer */}
      <PageFooter />
    </div>
  );
}
