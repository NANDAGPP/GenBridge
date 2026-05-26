"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { useLanguage } from "../../utils/useLanguage";
import { Send, CheckCircle2, MessageSquare, ThumbsUp, Filter, Info } from "lucide-react";

// Data Awal untuk Demo (Seed Data) dengan Translation Keys
const INITIAL_SUGGESTIONS = [
  {
    id: 101,
    nameKey: "saran_seed_name_1",
    categoryKey: "FEATURE",
    textKey: "saran_seed_text_1",
    upvotes: 42,
    date: "18/05/2026",
    developerReplyKey: "saran_seed_reply_1"
  },
  {
    id: 102,
    nameKey: "saran_seed_name_2",
    categoryKey: "SECURITY",
    textKey: "saran_seed_text_2",
    upvotes: 58,
    date: "19/05/2026",
    developerReplyKey: "saran_seed_reply_2"
  },
  {
    id: 103,
    nameKey: "saran_seed_name_3",
    categoryKey: "UI",
    textKey: "saran_seed_text_3",
    upvotes: 29,
    date: "20/05/2026",
    developerReplyKey: "saran_seed_reply_3"
  },
  {
    id: 104,
    nameKey: "saran_seed_name_4",
    categoryKey: "PARTNERSHIP",
    textKey: "saran_seed_text_4",
    upvotes: 31,
    date: "21/05/2026",
    developerReplyKey: "saran_seed_reply_4"
  }
];

export default function SaranPage() {
  const { t, lang } = useLanguage();
  const [suggestions, setSuggestions] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("UI");
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [userUpvoted, setUserUpvoted] = useState([]);

  // Ambil data saran dari localStorage & seed jika kosong
  useEffect(() => {
    try {
      const stored = localStorage.getItem("jembatan_generasi_suggestions");
      const upvoted = localStorage.getItem("genbridge_user_upvotes");
      
      if (upvoted) {
        setTimeout(() => {
          setUserUpvoted(JSON.parse(upvoted));
        }, 0);
      }

      if (stored) {
        setTimeout(() => {
          setSuggestions(JSON.parse(stored));
        }, 0);
      } else {
        localStorage.setItem("jembatan_generasi_suggestions", JSON.stringify(INITIAL_SUGGESTIONS));
        setTimeout(() => {
          setSuggestions(INITIAL_SUGGESTIONS);
        }, 0);
      }
    } catch (e) {
      console.error(e);
      setTimeout(() => {
        setSuggestions(INITIAL_SUGGESTIONS);
      }, 0);
    }
  }, []);

  // Handle pengiriman saran baru
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newSuggestion = {
      id: Date.now(),
      name: name.trim() || "Anonim",
      email: email.trim() || "-",
      category, // UI, FEATURE, SECURITY, PARTNERSHIP
      text: text.trim(),
      upvotes: 0,
      date: new Date().toLocaleDateString(lang === "ID" ? "id-ID" : "en-US"),
      developerReply: null
    };

    const updated = [newSuggestion, ...suggestions];
    setSuggestions(updated);
    localStorage.setItem("jembatan_generasi_suggestions", JSON.stringify(updated));

    // Reset Form
    setName("");
    setEmail("");
    setText("");
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  // Handle upvote saran
  const handleUpvote = (id) => {
    if (userUpvoted.includes(id)) {
      // Cancel upvote
      const updatedUpvotes = userUpvoted.filter((item) => item !== id);
      setUserUpvoted(updatedUpvotes);
      localStorage.setItem("genbridge_user_upvotes", JSON.stringify(updatedUpvotes));

      const updatedSuggestions = suggestions.map((item) => {
        if (item.id === id) {
          return { ...item, upvotes: Math.max(0, item.upvotes - 1) };
        }
        return item;
      });
      setSuggestions(updatedSuggestions);
      localStorage.setItem("jembatan_generasi_suggestions", JSON.stringify(updatedSuggestions));
    } else {
      // Add upvote
      const updatedUpvotes = [...userUpvoted, id];
      setUserUpvoted(updatedUpvotes);
      localStorage.setItem("genbridge_user_upvotes", JSON.stringify(updatedUpvotes));

      const updatedSuggestions = suggestions.map((item) => {
        if (item.id === id) {
          return { ...item, upvotes: item.upvotes + 1 };
        }
        return item;
      });
      setSuggestions(updatedSuggestions);
      localStorage.setItem("jembatan_generasi_suggestions", JSON.stringify(updatedSuggestions));
    }
  };

  // Helper untuk melokalisasi kategori
  const getCategoryLabel = (catKey) => {
    switch (catKey) {
      case "UI":
      case "UI/UX":
        return t("saran_opt_ui");
      case "FEATURE":
      case "Ide Fitur":
        return t("saran_opt_feature");
      case "SECURITY":
      case "Keamanan":
        return t("saran_opt_security");
      case "PARTNERSHIP":
      case "Kemitraan":
        return t("saran_opt_partner");
      default:
        return catKey;
    }
  };

  const filterKeys = ["ALL", "UI", "FEATURE", "SECURITY", "PARTNERSHIP"];

  // Filter saran secara aman (mendukung key lama & baru)
  const filteredSuggestions = activeFilter === "ALL"
    ? suggestions
    : suggestions.filter((item) => {
        const itemCat = item.categoryKey || item.category;
        return (
          itemCat === activeFilter ||
          (activeFilter === "UI" && itemCat === "UI/UX") ||
          (activeFilter === "FEATURE" && itemCat === "Ide Fitur") ||
          (activeFilter === "SECURITY" && itemCat === "Keamanan") ||
          (activeFilter === "PARTNERSHIP" && itemCat === "Kemitraan")
        );
      });

  return (
    <div className="min-h-screen bg-relawan-bg flex flex-col font-sans selection:bg-relawan-primary selection:text-white">
      <title>{lang === "ID" ? "Kotak Saran - GenBridge" : "Suggestion Box - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("saran_box_badge")} title={t("saran_box_title")} description={t("saran_box_desc")} />

      <main className="page-section grid flex-grow grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        
        {/* KIRI: Form Submit Saran (5/12 cols) */}
        <section className="lg:col-span-5">
          <div className="ui-card sticky top-24 p-8">
            <h3 className="mb-6 border-b border-slate-100 pb-3 font-display text-lg font-semibold text-slate-900">
              {t("saran_form_title")}
            </h3>

            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h4 className="text-lg font-bold text-slate-900">{t("saran_success_msg")}</h4>
                <p className="text-slate-500 text-xs max-w-xs mx-auto font-medium leading-relaxed">
                  {t("saran_success_submsg")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block mb-1.5 text-slate-650" htmlFor="sug-name">{t("saran_lbl_name")}</label>
                  <input
                    type="text"
                    id="sug-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("saran_placeholder_name")}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block mb-1.5 text-slate-650" htmlFor="sug-email">{t("saran_lbl_email")}</label>
                  <input
                    type="email"
                    id="sug-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("saran_placeholder_email")}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block mb-1.5 text-slate-650">{t("saran_lbl_category")}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="input-field"
                  >
                    <option value="UI">{t("saran_opt_ui")}</option>
                    <option value="FEATURE">{t("saran_opt_feature")}</option>
                    <option value="SECURITY">{t("saran_opt_security")}</option>
                    <option value="PARTNERSHIP">{t("saran_opt_partner")}</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1.5 text-slate-650" htmlFor="sug-text">{t("saran_lbl_text")}</label>
                  <textarea
                    id="sug-text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={t("saran_placeholder_text")}
                    rows="5"
                    className="input-field"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-full">
                  <Send className="h-4 w-4" />
                  {t("saran_btn_submit")}
                </button>
              </form>
            )}

            <div className="mt-6 flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-relawan-primary" />
              <div className="text-[10px] leading-relaxed font-semibold">
                {t("saran_box_note")}
              </div>
            </div>
          </div>
        </section>

        {/* KANAN: Daftar Saran & Feedback Board (7/12 cols) */}
        <section className="lg:col-span-7 space-y-6">
          {/* Header Filter */}
          <div className="ui-card flex flex-wrap items-center justify-between gap-4 p-4">
            <span className="flex items-center gap-1.5 text-xs font-medium text-slate-800">
              <Filter className="w-4 h-4 text-slate-500" />
              <span>{t("saran_filter_lbl")}</span>
            </span>

            <div className="flex flex-wrap gap-1.5">
              {filterKeys.map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveFilter(key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeFilter === key
                      ? "bg-relawan-primary text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {key === "ALL" ? t("tag_all") : getCategoryLabel(key)}
                </button>
              ))}
            </div>
          </div>

          {/* List Cards */}
          <div className="space-y-4">
            {filteredSuggestions.length === 0 ? (
              <div className="ui-card p-12 text-center text-slate-500">
                <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="font-bold text-sm">{t("saran_list_empty_title")}</p>
                <p className="text-xs mt-1 font-medium">{t("saran_list_empty_desc")}</p>
              </div>
            ) : (
              filteredSuggestions.map((rawItem) => {
                // Lokalisasi item mock secara dinamis atau pakai input user langsung
                const item = {
                  id: rawItem.id,
                  name: rawItem.nameKey ? t(rawItem.nameKey) : rawItem.name,
                  category: getCategoryLabel(rawItem.categoryKey || rawItem.category),
                  text: rawItem.textKey ? t(rawItem.textKey) : rawItem.text,
                  upvotes: rawItem.upvotes,
                  date: rawItem.date,
                  developerReply: rawItem.developerReplyKey ? t(rawItem.developerReplyKey) : rawItem.developerReply
                };
                
                const isUpvoted = userUpvoted.includes(rawItem.id);
                const rawCategory = rawItem.categoryKey || rawItem.category;

                return (
                  <div
                    key={rawItem.id}
                    className="ui-card space-y-4 p-6 md:p-8"
                  >
                    {/* Category Label */}
                    <div className="flex items-center justify-between">
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide ${
                        rawCategory === "UI" || rawCategory === "UI/UX" ? "bg-amber-50 text-amber-900" :
                        rawCategory === "FEATURE" || rawCategory === "Ide Fitur" ? "bg-slate-100 text-relawan-primary" :
                        rawCategory === "SECURITY" || rawCategory === "Keamanan" ? "bg-red-50 text-red-800" :
                        "bg-emerald-50 text-emerald-800"
                      }`}>
                        {item.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold">{item.date}</span>
                    </div>

                    {/* Content Text */}
                    <div className="space-y-1">
                      <h4 className="text-sm font-medium text-slate-900">{item.name}</h4>
                      <p className="whitespace-pre-wrap text-xs leading-relaxed text-slate-600">{item.text}</p>
                    </div>

                    {/* Actions and Upvote */}
                    <div className="flex items-center gap-4 pt-2 border-t border-slate-100/60 justify-between">
                      <button
                        onClick={() => handleUpvote(rawItem.id)}
                        className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isUpvoted
                            ? "border-relawan-primary/30 bg-slate-50 text-relawan-primary"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <ThumbsUp className={`h-3.5 w-3.5 ${isUpvoted ? "fill-relawan-primary text-relawan-primary" : ""}`} />
                        <span>{t("saran_btn_upvote")} ({item.upvotes})</span>
                      </button>
                    </div>

                    {/* Developer Response Block */}
                    {item.developerReply && (
                      <div className="mt-3 space-y-1 rounded-lg border border-slate-200 border-l-4 border-l-relawan-primary bg-slate-50 p-4">
                        <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wide text-relawan-primary">
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>{t("saran_dev_reply_title")}</span>
                        </div>
                        <p className="text-xs italic leading-relaxed text-slate-600">
                          &ldquo;{item.developerReply}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

      </main>

      <PageFooter />
    </div>
  );
}
