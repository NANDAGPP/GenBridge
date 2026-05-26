"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { useLanguage } from "../../utils/useLanguage";
import { MessageSquare, Heart, Quote, PlusCircle, User } from "lucide-react";

// Data Kebijaksanaan Default (Pre-populated)
const DEFAULT_WISDOM_QUOTES = [
  {
    id: "w-1",
    elderName: "Kakek Budi",
    elderAge: 78,
    volunteerName: "Relawan Andi",
    topic: "Sabar & Usaha",
    quote: "Kesabaran itu seperti menanam padi. Kita harus tekun merawatnya di lumpur yang kotor sebelum akhirnya bisa menikmati butir beras yang putih bersih dan pulen. Jangan terburu-buru dalam hidup.",
    likes: 42,
    hasLiked: false,
    avatar: "/grandfather_wisdom.png"
  },
  {
    id: "w-2",
    elderName: "Nenek Aminah",
    elderAge: 72,
    volunteerName: "Relawan Siska",
    topic: "Hubungan Keluarga",
    quote: "Kunci pernikahan yang langgeng itu sederhana: jangan pernah pergi tidur dengan amarah di dada. Selesaikan masalah sebelum bantal menyentuh kepala, dan selalu minta maaf terlebih dahulu.",
    likes: 38,
    hasLiked: false,
    avatar: "/grandmother_wisdom.png"
  },
  {
    id: "w-3",
    elderName: "Kakek Soekarno",
    elderAge: 81,
    volunteerName: "Relawan Doni",
    topic: "Buku & Ilmu",
    quote: "Membaca buku itu seperti membuka jendela ke dunia lain. Tapi mengobrol dengan manusia yang telah kenyang makan asam garam kehidupan adalah seperti membaca perpustakaan hidup. Hargai setiap orang tua.",
    likes: 56,
    hasLiked: false,
    avatar: "/grandfather_alt.png"
  },
  {
    id: "w-4",
    elderName: "Nenek Kartini",
    elderAge: 75,
    volunteerName: "Relawan Alya",
    topic: "Mengejar Impian",
    quote: "Menjadi guru selama 40 tahun mengajari saya satu hal: setiap child adalah bintang yang bersinar di jalurnya sendiri. Jangan bandingkan kecepatan bersinar anakmu dengan bintang tetangga.",
    likes: 29,
    hasLiked: false,
    avatar: "/grandmother_alt.png"
  }
];

const getAvatarPath = (avatarStr) => {
  if (!avatarStr) return "/grandfather_wisdom.png";
  if (avatarStr.startsWith("/")) return avatarStr;
  
  // Jika data lama di localStorage masih berupa emoji, petakan ke gambar baru yang sesuai
  const mapping = {
    "👵": "/grandmother_wisdom.png",
    "👩‍🦳": "/grandmother_alt.png",
    "👴": "/grandfather_wisdom.png",
    "👨‍🦳": "/grandfather_alt.png",
    "🧔": "/grandfather_alt2.png",
    "👩": "/grandmother_alt2.png"
  };
  
  return mapping[avatarStr] || "/grandfather_wisdom.png";
};

export default function DindingKebijaksanaanPage() {
  const { t, lang } = useLanguage();
  const [quotes, setQuotes] = useState([]);
  
  // State Form Input Baru
  const [formElderName, setFormElderName] = useState("");
  const [formElderAge, setFormElderAge] = useState("");
  const [formVolunteerName, setFormVolunteerName] = useState("");
  const [formTopic, setFormTopic] = useState("");
  const [formQuote, setFormQuote] = useState("");

  // Load quotes dari localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("jembatan_generasi_wisdom_quotes");
      if (stored) {
        setTimeout(() => {
          setQuotes(JSON.parse(stored));
        }, 0);
      } else {
        setTimeout(() => {
          setQuotes(DEFAULT_WISDOM_QUOTES);
        }, 0);
        localStorage.setItem("jembatan_generasi_wisdom_quotes", JSON.stringify(DEFAULT_WISDOM_QUOTES));
      }
    } catch (e) {
      setTimeout(() => {
        setQuotes(DEFAULT_WISDOM_QUOTES);
      }, 0);
    }
  }, []);

  // Translasi dinamis untuk default quotes
  const getTranslatedQuotes = (quotesList) => {
    return quotesList.map(item => {
      let elderName = item.elderName;
      let topic = item.topic;
      let quote = item.quote;
      let volunteerName = item.volunteerName;

      if (item.id === "w-1") {
        elderName = t("elder_budi_name");
        topic = t("tag_patience_effort");
        quote = {
          ID: "Kesabaran itu seperti menanam padi. Kita harus tekun merawatnya di lumpur yang kotor sebelum akhirnya bisa menikmati butir beras yang putih bersih dan pulen. Jangan terburu-buru dalam hidup.",
          EN: "Patience is like growing rice. We must diligently tend to it in the dirty mud before finally enjoying the clean, white, and fluffy grains of rice. Do not rush through life.",
          ZH: "耐心就像种稻。我们必须在脏泥中辛勤照料，最后才能享用洁白蓬松的稻米。生命中不要急于求成。",
          FR: "La patience est comme la culture du riz. Nous devons le soigner avec diligence dans la boue sale avant de pouvoir enfin déguster des grains de riz blancs, propres et moelleux. Ne vous pressez pas dans la vie.",
          RU: "Терпение подобно выращиванию риса. Мы должны усердно ухаживать за ним в грязной грязи, прежде чем наконец насладиться чистыми, белыми и пушистыми зернами. Не торопитесь по жизни."
        }[lang] || item.quote;
        volunteerName = {
          ID: "Relawan Andi",
          EN: "Volunteer Andi",
          ZH: "志愿者安迪",
          FR: "Bénévole Andi",
          RU: "Волонтер Анди"
        }[lang] || item.volunteerName;
      } else if (item.id === "w-2") {
        elderName = t("elder_aminah_name");
        topic = t("tag_family_relations");
        quote = {
          ID: "Kunci pernikahan yang langgeng itu sederhana: jangan pernah pergi tidur dengan amarah di dada. Selesaikan masalah sebelum bantal menyentuh kepala, dan selalu minta maaf terlebih dahulu.",
          EN: "The key to a lasting marriage is simple: never go to bed with anger in your heart. Resolve the problem before the pillow touches your head, and always apologize first.",
          ZH: "白头偕老的秘诀很简单：永远不要带着愤怒入睡。在头碰到枕头前解决问题，并总是先道歉。",
          FR: "La clé d'un mariage durable est simple : ne vous couchez jamais avec de la colère dans le cœur. Résolvez le problème avant que l'oreiller ne touche votre tête, et excusez-vous toujours en premier.",
          RU: "Ключ к долгому браку прост: никогда не ложитесь спать с гневом в сердце. Решайте проблемы до того, как голова коснется подушки, и всегда извиняйтесь первыми."
        }[lang] || item.quote;
        volunteerName = {
          ID: "Relawan Siska",
          EN: "Volunteer Siska",
          ZH: "志愿者西斯卡",
          FR: "Bénévole Siska",
          RU: "Волонтер Сиска"
        }[lang] || item.volunteerName;
      } else if (item.id === "w-3") {
        elderName = t("elder_soekarno_name");
        topic = t("tag_books_knowledge");
        quote = {
          ID: "Membaca buku itu seperti membuka jendela ke dunia lain. Tapi mengobrol dengan manusia yang telah kenyang makan asam garam kehidupan adalah seperti membaca perpustakaan hidup. Hargai setiap orang tua.",
          EN: "Reading books is like opening a window to another world. But chatting with people who have weathered all seasons of life is like reading a living library. Value every senior.",
          ZH: "读书就像打开一扇通往另一个世界的窗户。但与历经沧桑的人聊天就像阅读一座活生生的图书馆。尊重每一位老人。",
          FR: "Lire des livres, c'est comme ouvrir une fenêtre sur un autre monde. Mais discuter avec des personnes qui ont traversé toutes les saisons de la vie, c'est comme lire une bibliothèque vivante. Valorisez chaque aîné.",
          RU: "Чтение книг подобно открытию окна в другой мир. Но общение с людьми, которые прожили долгую жизнь, подобно чтению живой библиотеки. Цените каждого пожилого человека."
        }[lang] || item.quote;
        volunteerName = {
          ID: "Relawan Doni",
          EN: "Volunteer Doni",
          ZH: "志愿者多尼",
          FR: "Bénévole Doni",
          RU: "Волонтер Дони"
        }[lang] || item.volunteerName;
      } else if (item.id === "w-4") {
        elderName = t("elder_kartini_name");
        topic = t("tag_learning_motivation");
        quote = {
          ID: "Menjadi guru selama 40 tahun mengajari saya satu hal: setiap anak adalah bintang yang bersinar di jalurnya sendiri. Jangan bandingkan kecepatan bersinar anakmu dengan bintang tetangga.",
          EN: "Being a teacher for 40 years taught me one thing: every child is a star that shines in its own path. Do not compare the shining speed of your child with the neighbor's star.",
          ZH: "当了40年老师教会我一件事：每个孩子都是在自己轨道上闪耀的星星。不要把你自己孩子的闪耀速度与邻居的星星相比。",
          FR: "Être enseignant pendant 40 ans m'a appris une chose : chaque enfant est une étoile qui brille sur son propre chemin. Ne comparez pas la vitesse de brillance de votre enfant avec l'étoile du voisin.",
          RU: "40 лет работы учителем научили меня одному: каждый ребенок — это звезда, которая сияет на своем собственном пути. Не сравнивайте скорость сияния вашего ребенка со звездой соседа."
        }[lang] || item.quote;
        volunteerName = {
          ID: "Relawan Alya",
          EN: "Volunteer Alya",
          ZH: "志愿者阿莉娅",
          FR: "Bénévole Alya",
          RU: "Волонтер Алия"
        }[lang] || item.volunteerName;
      }

      return {
        ...item,
        elderName,
        topic,
        quote,
        volunteerName
      };
    });
  };

  // Handler Sukai Kutipan (Like)
  const handleLike = (id) => {
    const updated = quotes.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          likes: item.hasLiked ? item.likes - 1 : item.likes + 1,
          hasLiked: !item.hasLiked
        };
      }
      return item;
    });
    setQuotes(updated);
    localStorage.setItem("jembatan_generasi_wisdom_quotes", JSON.stringify(updated));
  };

  // Handler Kirim Kutipan Baru
  const handleSubmitQuote = (e) => {
    e.preventDefault();
    if (!formElderName.trim() || !formVolunteerName.trim() || !formQuote.trim()) {
      alert(t("wisdom_alert_fill"));
      return;
    }

    const newQuote = {
      id: `custom-w-${Date.now()}`,
      elderName: formElderName.trim(),
      elderAge: parseInt(formElderAge) || 72,
      volunteerName: formVolunteerName.trim(),
      topic: formTopic.trim() || "Life Lessons",
      quote: formQuote.trim(),
      likes: 1,
      hasLiked: true,
      avatar: [
        "/grandfather_wisdom.png",
        "/grandmother_wisdom.png",
        "/grandfather_alt.png",
        "/grandmother_alt.png"
      ][Math.floor(Math.random() * 4)]
    };

    const updated = [newQuote, ...quotes];
    setQuotes(updated);
    localStorage.setItem("jembatan_generasi_wisdom_quotes", JSON.stringify(updated));

    // Reset Form
    setFormElderName("");
    setFormElderAge("");
    setFormVolunteerName("");
    setFormTopic("");
    setFormQuote("");
  };

  const translatedQuotes = getTranslatedQuotes(quotes);

  return (
    <div className="page-shell">
      <title>{lang === "ID" ? "Dinding Kebijaksanaan - GenBridge" : "Wall of Wisdom - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("wisdom_badge")} title={t("wisdom_title")} description={t("wisdom_desc")} />

      <main className="page-section grid flex-grow grid-cols-1 gap-10 lg:grid-cols-3">
        
        {/* KOLOM KIRI: FORM KIRIM KEBJAKSANAAN BARU */}
        <section className="lg:col-span-1">
          <div className="ui-card sticky top-24 p-6">
            <h2 className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-3 font-display text-lg font-semibold text-slate-900">
              <PlusCircle className="h-5 w-5 text-relawan-primary" />
              <span>{t("wisdom_form_title")}</span>
            </h2>

            <form onSubmit={handleSubmitQuote} className="space-y-4 text-xs font-bold text-slate-650">
              <div>
                <label className="block mb-1" htmlFor="vol-name">{t("wisdom_form_vol_label")}</label>
                <input
                  type="text"
                  id="vol-name"
                  value={formVolunteerName}
                  onChange={(e) => setFormVolunteerName(e.target.value)}
                  placeholder={t("wisdom_form_vol_ph")}
                  className="input-field"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block mb-1" htmlFor="elder-name">{t("wisdom_form_elder_label")}</label>
                  <input
                    type="text"
                    id="elder-name"
                    value={formElderName}
                    onChange={(e) => setFormElderName(e.target.value)}
                    placeholder={t("wisdom_form_elder_ph")}
                    className="input-field"
                    required
                  />
                </div>
                <div className="col-span-1">
                  <label className="block mb-1" htmlFor="elder-age">{t("wisdom_form_age_label")}</label>
                  <input
                    type="number"
                    id="elder-age"
                    value={formElderAge}
                    onChange={(e) => setFormElderAge(e.target.value)}
                    placeholder="78"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1" htmlFor="topic">{t("wisdom_form_topic_label")}</label>
                <input
                  type="text"
                  id="topic"
                  value={formTopic}
                  onChange={(e) => setFormTopic(e.target.value)}
                  placeholder={t("wisdom_form_topic_ph")}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block mb-1" htmlFor="quote">{t("wisdom_form_quote_label")}</label>
                <textarea
                  id="quote"
                  value={formQuote}
                  onChange={(e) => setFormQuote(e.target.value)}
                  placeholder={t("wisdom_form_quote_ph")}
                  rows="4"
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary font-semibold leading-relaxed"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-relawan-primary hover:bg-relawan-primary-hover text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-relawan-primary/10 text-center mt-2 cursor-pointer text-sm"
              >
                {t("wisdom_form_btn")}
              </button>
            </form>
          </div>
        </section>

        {/* KOLOM KANAN: DAFTAR KARTU KUTIPAN KEBJAKSANAAN */}
        <section className="lg:col-span-2 space-y-8">
          {translatedQuotes.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/60 shadow-sm">
              <p className="text-slate-500 font-bold">{t("wisdom_empty")}</p>
            </div>
          ) : (
            translatedQuotes.map((item) => (
              <div
                key={item.id}
                className="ui-card flex flex-col gap-6 p-6 md:flex-row md:p-8"
              >
                {/* Visual Avatar / Gambar Potret Kustom */}
                <div className="flex-shrink-0 flex justify-center md:justify-start">
                  <div className="w-24 h-24 rounded-full overflow-hidden relative aspect-square bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                    <Image
                      src={getAvatarPath(item.avatar)}
                      alt={`Potret ${item.elderName}`}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Konten Kutipan */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    {/* Header Kutipan */}
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-medium uppercase tracking-wide text-relawan-primary">
                        {item.topic}
                      </span>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold">
                        <User className="w-3.5 h-3.5 text-relawan-primary" />
                        <span>{t("wisdom_shared_by")}{item.volunteerName}</span>
                      </div>
                    </div>

                    {/* Kutipan Kebijaksanaan */}
                    <div className="relative pl-6">
                      <Quote className="w-8 h-8 text-relawan-primary/25 absolute top-0 left-0 -translate-x-3 -translate-y-2 fill-relawan-primary/10 rotate-180" />
                      <p className="text-slate-850 font-bold text-base md:text-lg leading-relaxed italic relative z-10">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* Footer Kutipan */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-6">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.elderName}</p>
                      <p className="text-[10px] text-slate-500 font-bold mt-0.5">
                        {item.elderAge} {t("wisdom_age_suffix")}
                      </p>
                    </div>

                    {/* Tombol Suka (Love Button) */}
                    <button
                      onClick={() => handleLike(item.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                        item.hasLiked
                          ? "bg-rose-50/80 border-rose-200 text-rose-600 shadow-sm shadow-rose-100"
                          : "bg-slate-50 border-slate-200/80 hover:bg-slate-100 text-slate-650"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${item.hasLiked ? "fill-rose-500 text-rose-500" : ""}`} />
                      <span>{item.likes} {t("wisdom_likes_suffix")}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </section>

      </main>

      {/* Footer */}
      <PageFooter />
    </div>
  );
}
