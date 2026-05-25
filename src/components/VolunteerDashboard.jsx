"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { 
  Phone, Users, BookOpen, Clock, Heart, Award, 
  ArrowRight, X, PhoneCall, Info, Check, ShieldCheck, 
  Calendar, Sparkles, Smile, MessageCircle, AlertCircle
} from "lucide-react";
import { useLanguage } from "../utils/useLanguage";

// Profil Lansia Default (Diperkaya dengan Lencana Konseling dan Jadwal Komersial)
const FALLBACK_ELDERS = [
  { 
    id: "kakek-budi", 
    name: "Kakek Budi", 
    topic: "Sejarah Perjuangan 1945 & Bercocok Tanam", 
    avatar: "/grandfather_wisdom.png", 
    age: 78, 
    gender: "L", 
    isDemo: true,
    isCounselor: true,
    tags: ["Sabar & Usaha", "Ketenangan Jiwa", "Pelajaran Hidup"],
    availableSlots: ["09:00 - 10:30", "14:00 - 15:30"],
    panti: "Panti Wreda Tresna Mulia, Jakarta"
  },
  { 
    id: "nenek-aminah", 
    name: "Nenek Aminah", 
    topic: "Resep Kuliner Tradisional & Seni Menjahit", 
    avatar: "/grandmother_wisdom.png", 
    age: 72, 
    gender: "P", 
    isDemo: true,
    isCounselor: true,
    tags: ["Hubungan Keluarga", "Kehangatan Ibu", "Kecemasan Kuliah"],
    availableSlots: ["10:00 - 11:30", "16:00 - 17:30"],
    panti: "Panti Sosial Wana Wreda, Semarang"
  },
  { 
    id: "kakek-soekarno", 
    name: "Kakek Soekarno", 
    topic: "Sastra Indonesia & Kisah Hidup Tempo Dulu", 
    avatar: "/grandfather_alt.png", 
    age: 81, 
    gender: "L", 
    isDemo: true,
    isCounselor: true,
    tags: ["Nasihat Karir", "Overthinking", "Ketangguhan Mental"],
    availableSlots: ["08:30 - 10:00", "15:00 - 16:30"],
    panti: "Panti Karya Kasih, Surabaya"
  },
  { 
    id: "nenek-kartini", 
    name: "Nenek Kartini", 
    topic: "Mendongeng Anak & Pengalaman Guru", 
    avatar: "/grandmother_alt.png", 
    age: 75, 
    gender: "P", 
    isDemo: true,
    isCounselor: false,
    tags: ["Buku & Ilmu", "Pendidikan Anak", "Motivasi Belajar"],
    availableSlots: ["09:00 - 11:00", "14:00 - 16:00"],
    panti: "Panti Wreda Harapan Kita, Bandung"
  }
];

const getAvatarPath = (avatarStr) => {
  if (!avatarStr) return "/grandfather_wisdom.png";
  if (avatarStr.startsWith("/")) return avatarStr;
  
  const mapping = {
    "👴": "/grandfather_wisdom.png",
    "👵": "/grandmother_wisdom.png",
    "👨‍🦳": "/grandfather_alt.png",
    "👩‍🦳": "/grandmother_alt.png",
    "🧔": "/grandfather_alt2.png",
    "👩": "/grandmother_alt2.png"
  };
  
  return mapping[avatarStr] || "/grandfather_wisdom.png";
};

const VOLUNTEER_PROFILES = [
  { id: "relawan-andi", name: "Relawan Andi", age: 21, motive: "Membantu mengenalkan teknologi kepada lansia dan bertukar cerita sejarah perjuangan.", avatar: "/volunteer_java.png" },
  { id: "relawan-siska", name: "Relawan Siska", age: 22, motive: "Mendengarkan keluh kesah lansia di panti dan membagikan lagu-lagu tradisional yang ceria.", avatar: "/volunteer_hijab.png" },
  { id: "relawan-doni", name: "Relawan Doni", age: 23, motive: "Berdiskusi sastra lama dan mengajari lansia cara berkirim pesan video dengan keluarga mereka.", avatar: "/volunteer_chinese.png" }
];

export default function VolunteerDashboard({ onStartCallSession }) {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState("volunteer"); // volunteer, curhat
  const [onlineElders, setOnlineElders] = useState([]);
  const [selectedElder, setSelectedElder] = useState(null);
  const [volunteerName, setVolunteerName] = useState("");
  const [isVerified, setIsVerified] = useState(false); // Simulasi verifikasi KTP Relawan
  const [status, setStatus] = useState("idle"); // idle, calling
  
  // Profil Relawan States
  const [selectedVolunteer, setSelectedVolunteer] = useState(null);
  const [customVolunteers, setCustomVolunteers] = useState([]);
  const [showRegForm, setShowRegForm] = useState(false);

  // Form states untuk Relawan Baru
  const [regName, setRegName] = useState("");
  const [regAge, setRegAge] = useState("");
  const [regMotive, setRegMotive] = useState("");
  const [regAvatar, setRegAvatar] = useState("/volunteer_java.png");

  // Form states untuk Edit Relawan
  const [showEditForm, setShowEditForm] = useState(false);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editMotive, setEditMotive] = useState("");
  const [editAvatar, setEditAvatar] = useState("/volunteer_java.png");
  
  // Booking/Scheduling States
  const [bookingElder, setBookingElder] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Curhat States (Stres filter)
  const [stressFilterKey, setStressFilterKey] = useState("tag_all");

  const [audioContext, setAudioContext] = useState(null);
  const dialIntervalRef = useRef(null);

  // Load custom volunteers dari localStorage
  useEffect(() => {
    try {
      const storedCustom = localStorage.getItem("jembatan_generasi_custom_volunteers");
      if (storedCustom) {
        setTimeout(() => {
          setCustomVolunteers(JSON.parse(storedCustom));
        }, 0);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleRegisterVolunteer = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regMotive.trim()) {
      alert(lang === "ID" ? "Harap isi semua kolom!" : "Please fill in all fields!");
      return;
    }

    const newVol = {
      id: `custom-vol-${Date.now()}`,
      name: regName.trim(),
      age: parseInt(regAge) || 20,
      motive: regMotive.trim(),
      avatar: regAvatar
    };

    const updated = [newVol, ...customVolunteers];
    setCustomVolunteers(updated);
    try {
      localStorage.setItem("jembatan_generasi_custom_volunteers", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    setSelectedVolunteer(newVol);
    setVolunteerName(newVol.name);
    setRegName("");
    setRegAge("");
    setRegMotive("");
    setRegAvatar("/volunteer_java.png");
    setShowRegForm(false);
  };

  const handleEditVolunteer = (e) => {
    e.preventDefault();
    if (!editName.trim() || !editMotive.trim()) {
      alert(lang === "ID" ? "Harap isi semua kolom!" : "Please fill in all fields!");
      return;
    }

    const updatedVol = {
      ...selectedVolunteer,
      name: editName.trim(),
      age: parseInt(editAge) || selectedVolunteer.age,
      motive: editMotive.trim(),
      avatar: editAvatar
    };

    let updated = [...customVolunteers];
    const index = updated.findIndex(v => v.id === selectedVolunteer.id);
    if (index > -1) {
      updated[index] = updatedVol;
    } else {
      updated.push(updatedVol);
    }

    setCustomVolunteers(updated);
    try {
      localStorage.setItem("jembatan_generasi_custom_volunteers", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    setSelectedVolunteer(updatedVol);
    setVolunteerName(updatedVol.name);
    setShowEditForm(false);
  };

  // Translate helper for elders profiles
  const getTranslatedElders = (eldersList) => {
    return eldersList.map(elder => {
      if (elder.isDemo) {
        let nameKey = "";
        let topicKey = "";
        let pantiKey = "";
        let tagsKeys = [];

        if (elder.id === "kakek-budi") {
          nameKey = "elder_budi_name";
          topicKey = "elder_budi_topic";
          pantiKey = "elder_budi_panti";
          tagsKeys = ["tag_patience_effort", "tag_peace_of_mind", "tag_life_lessons"];
        } else if (elder.id === "nenek-aminah") {
          nameKey = "elder_aminah_name";
          topicKey = "elder_aminah_topic";
          pantiKey = "elder_aminah_panti";
          tagsKeys = ["tag_family_relations", "tag_mother_warmth", "tag_college_anxiety"];
        } else if (elder.id === "kakek-soekarno") {
          nameKey = "elder_soekarno_name";
          topicKey = "elder_soekarno_topic";
          pantiKey = "elder_soekarno_panti";
          tagsKeys = ["tag_career_advice", "tag_overthinking", "tag_mental_resilience"];
        } else if (elder.id === "nenek-kartini") {
          nameKey = "elder_kartini_name";
          topicKey = "elder_kartini_topic";
          pantiKey = "elder_kartini_panti";
          tagsKeys = ["tag_books_knowledge", "tag_child_education", "tag_learning_motivation"];
        }

        return {
          ...elder,
          name: nameKey ? t(nameKey) : elder.name,
          topic: topicKey ? t(topicKey) : elder.topic,
          panti: pantiKey ? t(pantiKey) : elder.panti,
          tags: tagsKeys.length > 0 ? tagsKeys.map(k => t(k)) : elder.tags
        };
      }
      return elder;
    });
  };

  // Suara Dialing panggil
  const startDialingSound = () => {
    if (dialIntervalRef.current) return;
    const ctx = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (!audioContext) setAudioContext(ctx);

    const playDialTone = () => {
      try {
        if (ctx.state === "suspended") ctx.resume();
        const now = ctx.currentTime;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc1.frequency.setValueAtTime(440, now);
        osc2.frequency.setValueAtTime(480, now + 0.1);
        
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        
        osc1.start();
        osc2.start();
        osc1.stop(now + 1.2);
        osc2.stop(now + 1.2);
      } catch (e) {
        console.warn("Audio Context Error:", e);
      }
    };

    playDialTone();
    dialIntervalRef.current = setInterval(playDialTone, 2500);
  };

  const stopDialingSound = () => {
    if (dialIntervalRef.current) {
      clearInterval(dialIntervalRef.current);
      dialIntervalRef.current = null;
    }
  };

  // 1. Ambil data lansia online dari localStorage secara berkala
  useEffect(() => {
    const fetchOnlineElders = () => {
      try {
        const stored = localStorage.getItem("jembatan_generasi_online_elders");
        const list = stored ? JSON.parse(stored) : [];
        
        const realTimeIds = list.map(item => item.id);
        const filteredFallback = FALLBACK_ELDERS.filter(item => !realTimeIds.includes(item.id));
        
        // Map data agar memuat properti komersial yang baru
        const formattedFallback = filteredFallback.map(item => {
          const matched = FALLBACK_ELDERS.find(f => f.id === item.id);
          return { ...item, ...matched };
        });

        const formattedReal = list.map(item => {
          const matched = FALLBACK_ELDERS.find(f => f.id === item.id) || {
            isCounselor: true,
            tags: ["Pelajaran Hidup", "Ketenangan Jiwa"],
            availableSlots: ["09:00 - 11:00"],
            panti: "Panti Mandiri Baru"
          };
          return { ...item, ...matched };
        });

        setOnlineElders([...formattedReal, ...formattedFallback]);
      } catch (err) {
        console.error(err);
        setOnlineElders(FALLBACK_ELDERS);
      }
    };

    fetchOnlineElders();
    const interval = setInterval(fetchOnlineElders, 1500);

    // Sinkronisasi panggilan cross-tab
    const checkCallStatus = () => {
      try {
        const storedCall = localStorage.getItem("jembatan_generasi_call_state");
        if (storedCall) {
          const callState = JSON.parse(storedCall);
          
          if (callState.status === "connected" && status === "calling" && selectedElder && callState.elderId === selectedElder.id) {
            stopDialingSound();
            onStartCallSession(callState.volunteerName, selectedElder.name);
          }
          else if (callState.status === "idle" && status === "calling") {
            stopDialingSound();
            setStatus("idle");
            alert(`${selectedElder.name} sedang sibuk atau menolak panggilan.`);
            setSelectedElder(null);
          }
        }
      } catch (e) {
        console.error(e);
      }
    };
    const callStatusInterval = setInterval(checkCallStatus, 1000);

    const handleStorage = (e) => {
      if (e.key === "jembatan_generasi_call_state" || e.key === "jembatan_generasi_online_elders") {
        fetchOnlineElders();
        checkCallStatus();
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      clearInterval(interval);
      clearInterval(callStatusInterval);
      window.removeEventListener("storage", handleStorage);
      stopDialingSound();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, selectedElder]);

  const handleConnectCall = (elder) => {
    const nameToUse = volunteerName.trim() || (lang === "ID" ? "Relawan GenBridge" : lang === "ZH" ? "GenBridge 志愿者" : lang === "FR" ? "Bénévole GenBridge" : lang === "RU" ? "Волонтер GenBridge" : "GenBridge Volunteer");
    setSelectedElder(elder);
    setStatus("calling");
    startDialingSound();

    const newCallState = {
      status: "ringing",
      elderId: elder.id,
      elderName: elder.name,
      volunteerName: nameToUse,
      // eslint-disable-next-line react-hooks/purity
      channelName: `room-${elder.id}-${Date.now()}`
    };

    localStorage.setItem("jembatan_generasi_call_state", JSON.stringify(newCallState));
  };

  const handleCancelCall = () => {
    stopDialingSound();
    setStatus("idle");
    setSelectedElder(null);
    localStorage.removeItem("jembatan_generasi_call_state");
  };

  const handleSimulateAccept = () => {
    stopDialingSound();
    const nameToUse = volunteerName.trim() || (lang === "ID" ? "Relawan GenBridge" : "GenBridge Volunteer");
    const callState = {
      status: "connected",
      elderId: selectedElder.id,
      elderName: selectedElder.name,
      volunteerName: nameToUse,
      channelName: `room-${selectedElder.id}-${Date.now()}`
    };
    localStorage.setItem("jembatan_generasi_call_state", JSON.stringify(callState));
    onStartCallSession(nameToUse, selectedElder.name);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert(lang === "ID" ? "Harap pilih slot waktu!" : "Please select a time slot!");
      return;
    }
    setBookingSuccess(true);
  };

  const translatedElders = getTranslatedElders(onlineElders);

  const filteredElders = translatedElders.filter((elder) => {
    if (activeTab === "curhat") {
      if (!elder.isCounselor) return false;
      if (stressFilterKey === "tag_all") return true;
      return elder.tags.includes(stressFilterKey === "tag_all" ? "" : t(stressFilterKey));
    }
    return true;
  });

  const allVolunteers = VOLUNTEER_PROFILES.map(v => {
    const custom = customVolunteers.find(cv => cv.id === v.id);
    return custom || v;
  }).concat(customVolunteers.filter(cv => !VOLUNTEER_PROFILES.some(vp => vp.id === cv.id)));

  if (!selectedVolunteer) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] p-6 md:p-12">
        <div className="ui-card relative z-10 w-full max-w-4xl p-8 text-center md:p-10">
          
          {showRegForm ? (
            /* TAMPILAN FORM PENDAFTARAN RELAWAN BARU */
            <div className="space-y-6">
              <div>
                <span className="section-eyebrow mb-3 inline-block">
                  {lang === "ID" ? "Relawan Baru" : "New Volunteer"}
                </span>
                <h1 className="font-display text-2xl font-semibold text-slate-900">
                  {lang === "ID" ? "Daftar Profil Relawan" : "Register Volunteer Profile"}
                </h1>
                <p className="text-sm font-semibold text-slate-500 mt-1">
                  {lang === "ID" ? "Lengkapi data diri Anda untuk mulai menghubungkan keceriaan kepada para lansia." : "Fill in your profile to start connecting joy to the elders."}
                </p>
              </div>

              <form onSubmit={handleRegisterVolunteer} className="text-left space-y-5 max-w-2xl mx-auto text-xs font-bold text-slate-655 font-sans">
                {/* Pilihan Avatar Pemuda Indonesia */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 font-sans">{lang === "ID" ? "Pilih Gambar Profil (Avatar):" : "Choose Profile Picture (Avatar):"}</label>
                  <div className="flex gap-4 flex-wrap">
                    {[
                      { key: "/volunteer_java.png", label: "Jawa" },
                      { key: "/volunteer_papua.png", label: "Papua" },
                      { key: "/volunteer_sumatra.png", label: "Sumatra" },
                      { key: "/volunteer_chinese.png", label: "Tionghoa" },
                      { key: "/volunteer_bali.png", label: "Bali" },
                      { key: "/volunteer_hijab.png", label: "Hijab" }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setRegAvatar(opt.key)}
                        className={`w-16 h-16 rounded-full overflow-hidden relative aspect-square border-2 transition-all active:scale-95 flex items-center justify-center p-0 cursor-pointer ${
                          regAvatar === opt.key
                            ? "border-relawan-primary shadow-md ring-2 ring-relawan-primary/25 scale-105"
                            : "border-slate-200 bg-white hover:border-relawan-primary/50"
                        }`}
                        title={opt.label}
                      >
                        <Image
                          src={opt.key}
                          alt={opt.label}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 font-sans">
                  <div className="col-span-2">
                    <label className="block mb-1.5 font-sans" htmlFor="vol-reg-name">{lang === "ID" ? "Nama Lengkap" : "Full Name"}</label>
                    <input
                      type="text"
                      id="vol-reg-name"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder={lang === "ID" ? "Contoh: Andi Wijaya" : "e.g. Andi Wijaya"}
                      className="w-full bg-slate-55/60 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800 transition-all font-sans"
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block mb-1.5 font-sans" htmlFor="vol-reg-age">{lang === "ID" ? "Usia" : "Age"}</label>
                    <input
                      type="number"
                      id="vol-reg-age"
                      value={regAge}
                      onChange={(e) => setRegAge(e.target.value)}
                      placeholder="21"
                      className="w-full bg-slate-55/60 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800 transition-all font-sans"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5 font-sans" htmlFor="vol-reg-motive">{lang === "ID" ? "Motivasi / Keahlian Khusus" : "Motivation / Special Skills"}</label>
                  <textarea
                    id="vol-reg-motive"
                    value={regMotive}
                    onChange={(e) => setRegMotive(e.target.value)}
                    placeholder={lang === "ID" ? "Contoh: Suka mendengarkan cerita pahlawan dan bisa mengajari teknologi dasar..." : "e.g. Love hearing historical stories and can teach basic technology..."}
                    rows="3"
                    className="w-full bg-slate-55/60 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800 leading-relaxed transition-all font-sans"
                    required
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-relawan-primary hover:bg-relawan-primary-hover text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md active:scale-98 transition-all text-center cursor-pointer font-sans"
                  >
                    {lang === "ID" ? "Simpan & Masuk" : "Save & Login"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRegForm(false)}
                    className="bg-white hover:bg-slate-50 text-slate-700 py-3.5 px-6 rounded-xl border border-slate-300 font-bold text-sm shadow-sm active:scale-98 transition-all cursor-pointer font-sans"
                  >
                    {lang === "ID" ? "Kembali" : "Back"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* TAMPILAN UTAMA PILIH PROFIL RELAWAN */
            <div className="space-y-8 font-sans">
              <div>
                <span className="section-eyebrow mb-3 inline-block">
                  GenBridge Volunteer Mode
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold font-display leading-tight text-slate-800">
                  👋 {lang === "ID" ? "Selamat Datang, Relawan!" : "Welcome, Volunteers!"}
                </h1>
                <p className="text-base font-semibold text-slate-500 mt-1 font-sans">
                  {lang === "ID" ? "Silakan pilih profil Anda untuk masuk ke Dashboard Relawan:" : "Please select your profile to enter the Volunteer Dashboard:"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left max-w-3xl mx-auto font-sans">
                {allVolunteers.map((vol) => (
                  <button
                    key={vol.id}
                    onClick={() => {
                      setSelectedVolunteer(vol);
                      setVolunteerName(vol.name);
                    }}
                    className="w-full flex items-center gap-5 p-5 bg-white border border-slate-200/80 rounded-2xl hover:border-relawan-primary hover:bg-slate-50 active:scale-[0.98] transition-all text-left shadow-sm hover:shadow-md cursor-pointer group"
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden relative aspect-square bg-slate-50 border border-slate-100 flex-shrink-0 group-hover:scale-105 transition-transform shadow-inner">
                      <Image
                        src={vol.avatar}
                        alt={`Potret ${vol.name}`}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow font-sans">
                      <h3 className="text-lg font-bold text-slate-850">{vol.name}</h3>
                      <p className="text-xs text-slate-500 font-medium mt-1 line-clamp-1 italic">&ldquo;{vol.motive}&rdquo;</p>
                      <div className="flex gap-2 items-center mt-2.5">
                        <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-full">
                          {lang === "ID" ? `Usia: ${vol.age} Tahun` : `Age: ${vol.age} Y.O`}
                        </span>
                        {vol.id.startsWith("custom-") && (
                          <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full">
                            {lang === "ID" ? "Profil Kustom" : "Custom Profile"}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 border-t border-slate-200 pt-6 max-w-xl mx-auto font-sans">
                <button
                  onClick={() => setShowRegForm(true)}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-slate-800 py-3.5 px-6 rounded-2xl border border-slate-200/80 font-bold text-base transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  <span>➕</span>
                  <span className="font-bold">{lang === "ID" ? "Daftarkan Profil Relawan Baru" : "Register New Volunteer Profile"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen text-slate-900 pb-16 transition-colors duration-500 ${
      activeTab === "curhat" ? "bg-purple-950/5" : "bg-slate-50"
    }`}>
      
      {/* Top Banner Demo */}
      <div className="bg-slate-950 text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
            <Info className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <p className="font-semibold text-sm">
              {lang === "ID" ? "Mode Komersial & Multi-Tab GenBridge" : "GenBridge Commercial & Multi-Tab Mode"}
            </p>
            <p className="text-xs text-slate-400">
              {lang === "ID" 
                ? "Uji Coba: Buka tab lain, masuk sebagai Lansia, lalu klik Mulai. Hubungi mereka secara langsung dari dashboard ini!"
                : "Testing: Open another tab, enter as Elderly, then click Start. Call them directly from this dashboard!"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {lang === "ID" ? "Simulasi Sync Aktif" : "Active Sync Simulation"}
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <header className="border-b border-slate-200 bg-white py-8 px-6 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="section-eyebrow">{t("vol_title_badge")}</span>
            <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              {activeTab === "curhat" ? t("vol_title_curhat") : t("vol_title_main")}
            </h1>
            <p className="text-slate-600 mt-2 text-base md:text-lg max-w-2xl">
              {activeTab === "curhat" ? t("vol_desc_curhat") : t("vol_desc_main")}
            </p>
          </div>

          {/* Info Profil Relawan Aktif & Ganti Profil */}
          <div className="ui-card flex w-full items-center justify-between gap-5 p-5 lg:w-auto">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden relative aspect-square bg-white border border-slate-200/80 flex items-center justify-center shadow-sm">
                <Image
                  src={selectedVolunteer.avatar}
                  alt={`Potret ${selectedVolunteer.name}`}
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{lang === "ID" ? "Relawan Aktif" : "Active Volunteer"}</p>
                <h3 className="text-base font-bold text-slate-800 leading-tight mt-0.5">{selectedVolunteer.name}</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{selectedVolunteer.age} {t("wisdom_age_suffix")}</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-1.5 border-l border-slate-200 pl-4 font-sans">
              <button
                onClick={() => setIsVerified(!isVerified)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${
                  isVerified 
                    ? "bg-emerald-55/10 border-emerald-300 text-emerald-700" 
                    : "bg-white border-slate-300 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <ShieldCheck className={`w-3.5 h-3.5 ${isVerified ? "fill-emerald-600 text-emerald-100" : ""}`} />
                <span>{isVerified ? t("vol_verified") : t("vol_unverified")}</span>
              </button>
              <button
                onClick={() => {
                  setEditName(selectedVolunteer.name);
                  setEditAge(selectedVolunteer.age.toString());
                  setEditMotive(selectedVolunteer.motive);
                  setEditAvatar(selectedVolunteer.avatar);
                  setShowEditForm(true);
                }}
                className="text-[10px] font-bold bg-indigo-55/10 border border-indigo-200 text-indigo-700 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
              >
                ⚙️ {lang === "ID" ? "Edit Profil" : "Edit Profile"}
              </button>
              <button
                onClick={() => {
                  setSelectedVolunteer(null);
                  setStatus("idle");
                }}
                className="text-[10px] font-bold bg-white hover:bg-rose-50 text-rose-600 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-rose-200 transition-all cursor-pointer"
              >
                {lang === "ID" ? "Ganti Profil" : "Change Profile"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 mt-10">
        
        {/* TAB TOGGLE: Sukarelawan vs Curhat Stres (Dual Mode) */}
        <section className="flex justify-center mb-10">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex max-w-lg w-full border border-slate-200/60">
            <button
              onClick={() => setActiveTab("volunteer")}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "volunteer"
                  ? "bg-relawan-primary text-white shadow-md shadow-relawan-primary/10"
                  : "text-slate-600 hover:text-relawan-primary"
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>{t("vol_tab_volunteer")}</span>
            </button>
            <button
              onClick={() => setActiveTab("curhat")}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "curhat"
                  ? "bg-grad-curhat text-white shadow-md shadow-purple-600/10"
                  : "text-slate-600 hover:text-relawan-primary"
              }`}
            >
              <Smile className="w-4 h-4" />
              <span>{t("vol_tab_curhat")}</span>
            </button>
          </div>
        </section>

        {/* Filter Isu Stres (Khusus Tab Curhat) */}
        {activeTab === "curhat" && (
          <section className="bg-white border border-slate-200/60 p-6 rounded-3xl mb-8 shadow-sm">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-purple-600" />
              <span>{t("vol_stress_filter_lbl")}</span>
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {[
                { key: "tag_all", label: t("tag_all") },
                { key: "tag_peace_of_mind", label: t("tag_peace_of_mind") },
                { key: "tag_career_advice", label: t("tag_career_advice") },
                { key: "tag_family_relations", label: t("tag_family_relations") },
                { key: "tag_overthinking", label: t("tag_overthinking") },
                { key: "tag_mental_resilience", label: t("tag_mental_resilience") },
                { key: "tag_college_anxiety", label: t("tag_college_anxiety") }
              ].map((filterObj) => (
                <button
                  key={filterObj.key}
                  onClick={() => setStressFilterKey(filterObj.key)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    stressFilterKey === filterObj.key
                      ? "bg-purple-600 border-purple-600 text-white shadow-md shadow-purple-600/10"
                      : "bg-slate-50 border-slate-200/60 hover:bg-slate-100 text-slate-650"
                  }`}
                >
                  {filterObj.label}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* List Kakek Nenek */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-extrabold text-slate-900 font-display">
                {activeTab === "curhat" ? t("vol_online_title_counselor") : t("vol_online_title")}
              </h2>
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-sm text-slate-550 font-semibold">{t("vol_online_sync")}</p>
          </div>

          {filteredElders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/60 p-8">
              <p className="text-slate-500 font-bold text-lg">{t("vol_online_empty")}</p>
              <button
                onClick={() => setStressFilterKey("tag_all")}
                className="mt-4 text-purple-600 hover:underline text-sm font-bold"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredElders.map((elder) => {
                return (
                  <div
                    key={elder.id}
                    className={`ui-card flex flex-col justify-between gap-6 p-6 md:p-8 relative overflow-hidden ${
                      activeTab === "curhat" 
                        ? "hover:border-purple-300/80" 
                        : "hover:border-indigo-300/80"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row gap-5 items-start">
                      {/* Avatar besar */}
                      <div className="w-24 h-24 rounded-full overflow-hidden relative aspect-square bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Image
                          src={getAvatarPath(elder.avatar)}
                          alt={`Potret ${elder.name}`}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Detail Lansia */}
                      <div className="flex-grow space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-xl font-bold text-slate-900 leading-tight">{elder.name}</h3>
                          <span className="text-xs bg-slate-100 border border-slate-200/60 text-slate-600 font-semibold px-2 py-0.5 rounded-full">
                            {elder.age} {t("wisdom_age_suffix")}
                          </span>
                          {elder.isCounselor && (
                            <span className="text-[10px] bg-purple-105 text-purple-800 border border-purple-200/80 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                              <Sparkles className="w-3 h-3 fill-purple-600 text-purple-600" />
                              <span>{t("vol_badge_wise")}</span>
                            </span>
                          )}
                        </div>

                        {/* Nama Panti */}
                        <p className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                          <span className="text-slate-400">🏫</span> {elder.panti}
                        </p>
                        
                        {/* Lencana Verifikasi KTP Relawan Pengingat */}
                        <div className="flex items-center gap-1.5 text-xs text-slate-550">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 fill-emerald-50" />
                          <span className="font-semibold">{t("vol_panti_verified")}</span>
                        </div>

                        {/* Topik Pilihan / Keahlian */}
                        <div className="pt-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            <span>{activeTab === "curhat" ? t("vol_topic_focus") : t("vol_topic_favorite")}</span>
                          </p>
                          <p className="text-slate-800 text-sm font-semibold mt-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                            {elder.topic}
                          </p>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {elder.tags.map((tag) => {
                            const isFilterActive = activeTab === "curhat" && stressFilterKey !== "tag_all" && tag === t(stressFilterKey);
                            return (
                              <span
                                key={tag}
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                                  isFilterActive
                                    ? "bg-purple-600 text-white"
                                    : "bg-slate-100 text-slate-605 border border-slate-200/50"
                                }`}
                              >
                                #{tag}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Tombol Kontrol Aksi */}
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                      {/* Booking Button (Commercial Feature) */}
                      <button
                        onClick={() => setBookingElder(elder)}
                        className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-705 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-all cursor-pointer active:scale-95 shadow-sm"
                      >
                        <Calendar className="w-4 h-4 text-slate-500" />
                        <span>{t("vol_btn_schedule")}</span>
                      </button>

                      {/* Call Now Button */}
                      <button
                        onClick={() => handleConnectCall(elder)}
                        className={`w-full text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-all hover:gap-3 cursor-pointer active:scale-95 shadow-md ${
                          activeTab === "curhat"
                            ? "bg-grad-curhat hover:opacity-90 shadow-purple-600/10"
                            : "bg-relawan-primary hover:bg-relawan-primary-hover shadow-relawan-primary/10"
                        }`}
                      >
                        <Phone className="w-3.5 h-3.5 fill-white text-white" />
                        <span>{t("vol_btn_connect")}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* DIALOG MEMANGGIL (RINGING) */}
      {status === "calling" && selectedElder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-6">
          <div className="ui-card relative w-full max-w-md overflow-hidden bg-slate-900 p-8 text-center text-white">
            
            <div className="w-24 h-24 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center mx-auto mb-6 relative">
              <PhoneCall className="h-10 w-10 text-relawan-accent" />
            </div>

            <span className="text-xs tracking-widest font-bold text-purple-450 uppercase bg-purple-500/10 border border-purple-500/20 px-4 py-1.5 rounded-full">
              {t("vol_ringing_sync")}
            </span>

            <h3 className="mt-6 text-xl font-semibold text-white">{selectedElder.name}</h3>
            <p className="text-sm text-slate-400 mt-1">{selectedElder.panti}</p>

            <div className="my-6 bg-slate-950/50 rounded-2xl p-4 border border-slate-800/80 text-left space-y-2">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t("vol_topic_focus")}</p>
              <p className="text-xs text-slate-200 font-semibold italic">&ldquo;{selectedElder.topic}&rdquo;</p>
              {activeTab === "curhat" && (
                <div className="flex gap-1.5 flex-wrap pt-2 border-t border-slate-800">
                  <span className="text-[9px] bg-purple-600/30 text-purple-300 font-bold px-2 py-0.5 rounded border border-purple-500/20">
                    {lang === "ID" ? "Mode: Curhat Pereda Stres" : "Mode: Stress Relief Chat"}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              {t("vol_ringing_desc")}
            </p>

            {/* Aksi */}
            <div className="flex flex-col gap-3">
               <button
                onClick={handleSimulateAccept}
                className="w-full bg-lansia-green hover:bg-lansia-green-hover text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-5 h-5" />
                <span>{t("vol_ringing_btn_sim")}</span>
              </button>

              <button
                onClick={handleCancelCall}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-350 font-semibold py-3 px-6 rounded-xl transition-all active:scale-95 cursor-pointer"
              >
                {t("vol_ringing_btn_cancel")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DIALOG PENJADWALAN BOOKING (COMMERCIAL FEATURE) */}
      {bookingElder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-6">
          <div className="ui-card relative w-full max-w-md p-8 text-left">
            <button
              onClick={() => setBookingElder(null)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-605 hover:bg-slate-50 rounded-xl transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingSuccess ? (
              /* SUKSES BOOKING */
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-450 flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{t("vol_book_success")}</h3>
                <p className="text-sm text-slate-600 max-w-xs mx-auto">
                  {lang === "ID" 
                    ? `Jadwal curhat Anda bersama ${bookingElder.name} pada jam ${selectedSlot} telah tersimpan. Pengingat SMS & WhatsApp akan dikirimkan 15 menit sebelum panggilan dimulai.`
                    : `Your chat session with ${bookingElder.name} at ${selectedSlot} has been booked. A reminder will be sent via SMS & WhatsApp 15 minutes before the session.`
                  }
                </p>
              </div>
            ) : (
              /* INPUT JADWAL */
              <div>
                <span className="text-[10px] font-black text-indigo-650 uppercase tracking-widest bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                  {t("vol_book_badge")}
                </span>
                
                <h3 className="text-xl font-extrabold text-slate-900 mt-4">{t("vol_book_title")}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {t("vol_book_desc")}
                </p>

                <div className="flex gap-4 items-center bg-slate-50 p-4 rounded-xl border border-slate-100 my-5">
                  <div className="text-3xl">{bookingElder.avatar}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{bookingElder.name}</h4>
                    <p className="text-xs text-slate-500">{bookingElder.panti}</p>
                  </div>
                </div>

                <form onSubmit={handleConfirmBooking} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{t("vol_book_label")}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {bookingElder.availableSlots.map((slot) => (
                        <label
                          key={slot}
                          className={`flex items-center justify-center p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                            selectedSlot === slot
                              ? "bg-indigo-650 border-indigo-650 text-white shadow-md"
                              : "bg-slate-50 border-slate-205 hover:bg-slate-100 text-slate-700"
                          }`}
                        >
                          <input
                            type="radio"
                            name="booking_slot"
                            value={slot}
                            checked={selectedSlot === slot}
                            onChange={(e) => setSelectedSlot(e.target.value)}
                            className="hidden"
                          />
                          <span>{slot}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3.5 bg-amber-50 border border-amber-200/80 rounded-xl text-amber-900">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
                    <p className="text-[10px] font-semibold leading-relaxed">
                      {t("vol_book_note")}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-indigo-600/10 text-center text-sm cursor-pointer"
                  >
                    {t("vol_book_btn_confirm")}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EDIT VOLUNTEER PROFILE MODAL */}
      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-6 text-left text-slate-800">
          <div className="ui-card relative w-full max-w-xl p-8">
            <button
              onClick={() => setShowEditForm(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all cursor-pointer border-0"
            >
              <X className="w-6 h-6" />
            </button>
 
            <h2 className="mb-2 font-display text-xl font-semibold text-slate-900">{lang === "ID" ? "Edit Profil Relawan" : "Edit Volunteer Profile"}</h2>
            <p className="text-sm font-semibold text-slate-500 mb-6">{lang === "ID" ? "Ubah data diri Anda di bawah ini:" : "Update your profile details below:"}</p>
 
            <form onSubmit={handleEditVolunteer} className="space-y-5 text-xs font-bold text-slate-655">
              {/* Pilihan Avatar Pemuda Indonesia */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">{lang === "ID" ? "Pilih Gambar Profil (Avatar):" : "Choose Profile Picture (Avatar):"}</label>
                <div className="flex gap-3 flex-wrap">
                  {[
                    { key: "/volunteer_java.png", label: "Jawa" },
                    { key: "/volunteer_papua.png", label: "Papua" },
                    { key: "/volunteer_sumatra.png", label: "Sumatra" },
                    { key: "/volunteer_chinese.png", label: "Tionghoa" },
                    { key: "/volunteer_bali.png", label: "Bali" },
                    { key: "/volunteer_hijab.png", label: "Hijab" }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setEditAvatar(opt.key)}
                      className={`w-14 h-14 rounded-full overflow-hidden relative aspect-square border-2 transition-all active:scale-95 flex items-center justify-center p-0 cursor-pointer ${
                        editAvatar === opt.key
                          ? "border-relawan-primary shadow-md ring-2 ring-relawan-primary/25 scale-105"
                          : "border-slate-200 bg-white hover:border-relawan-primary/50"
                      }`}
                      title={opt.label}
                    >
                      <Image
                        src={opt.key}
                        alt={opt.label}
                        width={56}
                        height={56}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
 
              <div className="grid grid-cols-3 gap-4 text-left">
                <div className="col-span-2">
                  <label className="block mb-1.5" htmlFor="edit-vol-name">{lang === "ID" ? "Nama Lengkap" : "Full Name"}</label>
                  <input
                    type="text"
                    id="edit-vol-name"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-350 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800 transition-all"
                    required
                  />
                </div>
                <div className="col-span-1">
                  <label className="block mb-1.5" htmlFor="edit-vol-age">{lang === "ID" ? "Usia" : "Age"}</label>
                  <input
                    type="number"
                    id="edit-vol-age"
                    value={editAge}
                    onChange={(e) => setEditAge(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-350 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800 transition-all"
                    required
                  />
                </div>
              </div>
 
              <div className="text-left">
                <label className="block mb-1.5" htmlFor="edit-vol-motive">{lang === "ID" ? "Motivasi / Keahlian Khusus" : "Motivation / Special Skills"}</label>
                <textarea
                  id="edit-vol-motive"
                  value={editMotive}
                  onChange={(e) => setEditMotive(e.target.value)}
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-350 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-800 leading-relaxed transition-all"
                  required
                />
              </div>
 
              <div className="flex gap-4 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-relawan-primary hover:bg-relawan-primary-hover text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md active:scale-98 transition-all cursor-pointer"
                >
                  {lang === "ID" ? "Simpan Perubahan" : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditForm(false)}
                  className="bg-white hover:bg-slate-50 text-slate-700 py-3.5 px-6 rounded-xl border border-slate-300 font-bold text-sm shadow-sm active:scale-98 transition-all cursor-pointer"
                >
                  {lang === "ID" ? "Batal" : "Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
 
    </div>
  );
}
