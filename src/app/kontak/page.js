"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { Mail, Phone, MapPin, Building, ClipboardCheck, HelpCircle, CheckCircle } from "lucide-react";
import { useLanguage } from "../../utils/useLanguage";

const BENEFITS = [
  { icon: ClipboardCheck, titleKey: "contact_b1_title", descKey: "contact_b1_desc" },
  { icon: Building, titleKey: "contact_b2_title", descKey: "contact_b2_desc" },
  { icon: HelpCircle, titleKey: "contact_b3_title", descKey: "contact_b3_desc" },
];

export default function KontakPage() {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    pantiName: "",
    adminName: "",
    city: "",
    phone: "",
    residentsCount: "",
    needsHardware: "no",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.pantiName || !formData.adminName || !formData.phone) {
      alert(t("contact_alert_fill"));
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/30 flex flex-col font-sans selection:bg-relawan-primary selection:text-white">
      <title>{lang === "ID" ? "Hubungi Kami - GenBridge" : "Contact Us - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("contact_badge")} title={t("contact_title")} description={t("contact_desc")} accent="emerald" />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 w-full flex-grow">
        <section className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="mb-3 font-display text-xl font-semibold text-slate-900">{t("contact_why_title")}</h2>
            <p className="text-sm leading-relaxed text-slate-600">{t("contact_why_desc")}</p>
          </div>

          <div className="space-y-4">
            {BENEFITS.map((item) => (
              <div key={item.titleKey} className="flex gap-4 p-4 rounded-2xl bg-white/60 border border-slate-200/50 shadow-sm hover:shadow-md transition-all">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-relawan-primary/10 border border-relawan-primary/20 flex items-center justify-center text-relawan-primary">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-900">{t(item.titleKey)}</h4>
                  <p className="mt-1 text-xs text-slate-600">{t(item.descKey)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-8 text-sm text-slate-600">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{t("contact_info_title")}</p>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-relawan-primary" />
              <span>+62 812-3456-7890 (Kemitraan GenBridge)</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-relawan-primary" />
              <span>mitra@jembatangenerasi.org</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-relawan-primary" />
              <span>Gedung Kemanusiaan Lt. 4, Jakarta Selatan</span>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7">
          <div className="bg-white/85 backdrop-blur-md rounded-3xl p-8 border border-slate-200/60 shadow-lg">
            {submitted ? (
              <div className="space-y-4 py-10 text-center">
                <CheckCircle className="mx-auto h-12 w-12 text-emerald-600" />
                <h3 className="font-display text-xl font-semibold text-slate-900">{t("contact_form_success")}</h3>
                <p className="mx-auto max-w-md text-sm text-slate-600">{t("contact_form_success_desc")}</p>
                <button type="button" onClick={() => setSubmitted(false)} className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 px-6 rounded-xl text-sm transition-all cursor-pointer">
                  {t("contact_form_btn_another")}
                </button>
              </div>
            ) : (
              <>
                <h3 className="mb-6 border-b border-slate-100 pb-3 font-display text-lg font-semibold text-slate-900">
                  {t("contact_form_title")}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5 text-sm text-slate-700">
                  <div>
                    <label className="mb-1.5 block" htmlFor="pantiName">{t("contact_lbl_panti")}</label>
                    <input type="text" id="pantiName" name="pantiName" value={formData.pantiName} onChange={handleChange} placeholder={t("contact_ph_panti")} className="w-full bg-slate-50/50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30 font-medium text-sm" required />
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block" htmlFor="adminName">{t("contact_lbl_admin")}</label>
                      <input type="text" id="adminName" name="adminName" value={formData.adminName} onChange={handleChange} placeholder={t("contact_ph_admin")} className="w-full bg-slate-50/50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30 font-medium text-sm" required />
                    </div>
                    <div>
                      <label className="mb-1.5 block" htmlFor="phone">{t("contact_lbl_phone")}</label>
                      <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder={t("contact_ph_phone")} className="w-full bg-slate-50/50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30 font-medium text-sm" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block" htmlFor="city">{t("contact_lbl_city")}</label>
                      <input type="text" id="city" name="city" value={formData.city} onChange={handleChange} placeholder={t("contact_ph_city")} className="w-full bg-slate-50/50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30 font-medium text-sm" />
                    </div>
                    <div>
                      <label className="mb-1.5 block" htmlFor="residentsCount">{t("contact_lbl_count")}</label>
                      <input type="number" id="residentsCount" name="residentsCount" value={formData.residentsCount} onChange={handleChange} placeholder={t("contact_ph_count")} className="w-full bg-slate-50/50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30 font-medium text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-slate-600">{t("contact_lbl_needs")}</label>
                    <div className="flex flex-wrap gap-6">
                      {["yes", "no"].map((val) => (
                        <label key={val} className="flex cursor-pointer items-center gap-2 text-sm">
                          <input type="radio" name="needsHardware" value={val} checked={formData.needsHardware === val} onChange={handleChange} className="text-relawan-primary" />
                          <span>{val === "yes" ? t("contact_needs_yes") : t("contact_needs_no")}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-relawan-primary hover:bg-relawan-primary-hover text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md text-sm cursor-pointer">{t("contact_btn_submit")}</button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>

      <PageFooter />
    </div>
  );
}
