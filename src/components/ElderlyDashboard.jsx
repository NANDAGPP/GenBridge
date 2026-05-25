"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Phone, PhoneOff, Check, X, Volume2, User, Smile, Radio } from "lucide-react";
import { useLanguage } from "../utils/useLanguage";

// Data Lansia Mock untuk Demo
const ELDER_PROFILES = [
  { id: "kakek-budi", name: "Kakek Budi", topic: "Sejarah Perjuangan 1945 & Bercocok Tanam", avatar: "/grandfather_wisdom.png", age: 78, gender: "L" },
  { id: "nenek-aminah", name: "Nenek Aminah", topic: "Resep Kuliner Tradisional & Seni Menjahit", avatar: "/grandmother_wisdom.png", age: 72, gender: "P" },
  { id: "kakek-soekarno", name: "Kakek Soekarno", topic: "Sastra Indonesia & Kisah Hidup Tempo Dulu", avatar: "/grandfather_alt.png", age: 81, gender: "L" },
  { id: "nenek-kartini", name: "Nenek Kartini", topic: "Mendongeng Anak & Pengalaman Guru", avatar: "/grandmother_alt.png", age: 75, gender: "P" }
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

export default function ElderlyDashboard({ onStartCallSession }) {
  const { t } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [customProfiles, setCustomProfiles] = useState([]);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  
  // State Form Pendaftaran
  const [regName, setRegName] = useState("");
  const [regAge, setRegAge] = useState("");
  const [regTopic, setRegTopic] = useState("");
  const [regAvatar, setRegAvatar] = useState("👴");

  // State Form Edit Profil
  const [showEditForm, setShowEditForm] = useState(false);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editTopic, setEditTopic] = useState("");
  const [editAvatar, setEditAvatar] = useState("👴");

  const [status, setStatus] = useState("idle"); // idle, waiting, ringing
  const [incomingCallData, setIncomingCallData] = useState(null);
  const [audioContext, setAudioContext] = useState(null);
  const ringtoneIntervalRef = useRef(null);

  // Update daftar lansia online di localStorage
  const updateOnlineStatus = (profile, currentStatus) => {
    try {
      const stored = localStorage.getItem("jembatan_generasi_online_elders");
      let list = stored ? JSON.parse(stored) : [];
      
      // Hapus jika ada duplikat sebelumnya
      list = list.filter(item => item.id !== profile.id);
      
      if (currentStatus === "waiting") {
        list.push({
          id: profile.id,
          name: profile.name,
          topic: profile.topic,
          avatar: profile.avatar,
          age: profile.age,
          gender: profile.gender || "L",
          status: "waiting"
        });
      }
      
      localStorage.setItem("jembatan_generasi_online_elders", JSON.stringify(list));
    } catch (e) {
      console.error(e);
    }
  };

  const removeOnlineStatus = (id) => {
    try {
      const stored = localStorage.getItem("jembatan_generasi_online_elders");
      if (stored) {
        let list = JSON.parse(stored);
        list = list.filter(item => item.id !== id);
        localStorage.setItem("jembatan_generasi_online_elders", JSON.stringify(list));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // 2. Kontrol Ringtone Web Audio API
  const startRingtone = () => {
    if (ringtoneIntervalRef.current) return;
    
    // Inisialisasi Audio Context
    const ctx = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (!audioContext) setAudioContext(ctx);

    const playRingBeep = () => {
      try {
        if (ctx.state === "suspended") ctx.resume();
        
        // Ringtone Dering Telepon Klasik
        const now = ctx.currentTime;
        
        // Tone 1
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.frequency.setValueAtTime(440, now);
        osc1.frequency.setValueAtTime(480, now + 0.1);
        gain1.gain.setValueAtTime(0.08, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start();
        osc1.stop(now + 0.4);

        // Tone 2 (sedikit jeda)
        setTimeout(() => {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.frequency.setValueAtTime(440, ctx.currentTime);
          osc2.frequency.setValueAtTime(480, ctx.currentTime + 0.1);
          gain2.gain.setValueAtTime(0.08, ctx.currentTime);
          gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.start();
          osc2.stop(ctx.currentTime + 0.4);
        }, 500);

      } catch (e) {
        console.warn("Ringtone error:", e);
      }
    };

    // Mainkan pertama kali
    playRingBeep();
    // Ulangi setiap 2 detik
    ringtoneIntervalRef.current = setInterval(playRingBeep, 2000);
  };

  const stopRingtone = () => {
    if (ringtoneIntervalRef.current) {
      clearInterval(ringtoneIntervalRef.current);
      ringtoneIntervalRef.current = null;
    }
  };

  // Load custom profiles dari localStorage saat component dimuat
  useEffect(() => {
    try {
      const storedCustom = localStorage.getItem("jembatan_generasi_custom_elders");
      if (storedCustom) {
        setTimeout(() => {
          setCustomProfiles(JSON.parse(storedCustom));
        }, 0);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // 1. Sinkronisasi Status via localStorage
  useEffect(() => {
    if (!selectedProfile) return;

    // Bersihkan status online jika profil berubah
    updateOnlineStatus(selectedProfile, status);

    const checkCallState = () => {
      try {
        const storedCall = localStorage.getItem("jembatan_generasi_call_state");
        if (storedCall) {
          const callState = JSON.parse(storedCall);
          // Jika status panggilan ringing dan ditujukan untuk Lansia ini
          if (callState.status === "ringing" && callState.elderId === selectedProfile.id) {
            if (status !== "ringing") {
              setStatus("ringing");
              setIncomingCallData(callState);
              startRingtone();
            }
          } else if (callState.status === "connected" && callState.elderId === selectedProfile.id) {
            // Panggilan diterima, alihkan ke CallSession
            stopRingtone();
            updateOnlineStatus(selectedProfile, "connected");
            onStartCallSession(callState.volunteerName, selectedProfile.name);
          } else if (callState.status === "idle" && status === "ringing") {
            // Panggilan dibatalkan oleh relawan
            setStatus("idle");
            stopRingtone();
          }
        } else if (status === "ringing") {
          setStatus("idle");
          stopRingtone();
        }
      } catch (err) {
        console.error(err);
      }
    };

    // Jalankan pengecekan berkala (polling) setiap 1 detik
    const interval = setInterval(checkCallState, 1000);

    // Dengar event storage untuk respon instan antar tab
    const handleStorageChange = (e) => {
      if (e.key === "jembatan_generasi_call_state") {
        checkCallState();
      }
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleStorageChange);
      stopRingtone();
      // Bersihkan status online saat unmount
      removeOnlineStatus(selectedProfile.id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProfile, status]);

  // 3. Aksi Pengguna Lansia
  const handleStartShare = () => {
    setStatus("waiting");
    updateOnlineStatus(selectedProfile, "waiting");
    // Mainkan bunyi notifikasi tombol di-klik
    playNotificationClick();
  };

  const handleCancelShare = () => {
    setStatus("idle");
    updateOnlineStatus(selectedProfile, "idle");
    playNotificationClick();
  };

  const handleAcceptCall = () => {
    stopRingtone();
    if (!incomingCallData) return;

    const acceptedState = {
      ...incomingCallData,
      status: "connected"
    };
    
    // Tulis ke localStorage untuk memberi tahu tab Relawan
    localStorage.setItem("jembatan_generasi_call_state", JSON.stringify(acceptedState));
    updateOnlineStatus(selectedProfile, "connected");
    
    // Masuk ke layar panggilan
    onStartCallSession(incomingCallData.volunteerName, selectedProfile.name);
  };

  const handleRejectCall = () => {
    stopRingtone();
    setStatus("idle");
    updateOnlineStatus(selectedProfile, "idle");

    // Reset status panggilan ke idle
    localStorage.setItem("jembatan_generasi_call_state", JSON.stringify({
      status: "idle",
      elderId: null,
      elderName: null,
      volunteerName: null
    }));
  };

  const playNotificationClick = () => {
    try {
      const ctx = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      if (!audioContext) setAudioContext(ctx);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(650, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  };

  // Handler Kirim Pendaftaran Profil Baru
  const handleRegisterProfile = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regAge.trim() || !regTopic.trim()) {
      alert("Harap isi semua kolom terlebih dahulu!");
      return;
    }

    const newProfile = {
      id: `custom-${Date.now()}`,
      name: regName.trim(),
      age: parseInt(regAge) || 70,
      topic: regTopic.trim(),
      avatar: regAvatar,
      gender: regAvatar === "👵" || regAvatar === "👩‍🦳" || regAvatar === "👩" ? "P" : "L"
    };

    const updated = [...customProfiles, newProfile];
    setCustomProfiles(updated);
    localStorage.setItem("jembatan_generasi_custom_elders", JSON.stringify(updated));

    // Reset Form
    setRegName("");
    setRegAge("");
    setRegTopic("");
    setRegAvatar("👴");
    setShowRegisterForm(false);
    playNotificationClick();

    // Langsung Login dengan profil baru tersebut!
    setSelectedProfile(newProfile);
  };

  const handleEditProfileSubmit = (e) => {
    e.preventDefault();
    if (!editName.trim() || !editAge.trim() || !editTopic.trim()) {
      alert("Harap isi semua kolom!");
      return;
    }

    const updatedProfile = {
      ...selectedProfile,
      name: editName.trim(),
      age: parseInt(editAge) || selectedProfile.age,
      topic: editTopic.trim(),
      avatar: editAvatar,
      gender: editAvatar === "👵" || editAvatar === "👩‍🦳" || editAvatar === "👩" ? "P" : "L"
    };

    // Update customProfiles list
    let updatedCustom = [...customProfiles];
    const index = updatedCustom.findIndex(cp => cp.id === selectedProfile.id);
    if (index > -1) {
      updatedCustom[index] = updatedProfile;
    } else {
      updatedCustom.push(updatedProfile);
    }

    setCustomProfiles(updatedCustom);
    localStorage.setItem("jembatan_generasi_custom_elders", JSON.stringify(updatedCustom));
    
    // Update selected profile
    setSelectedProfile(updatedProfile);
    setShowEditForm(false);
    
    if (status === "waiting" || status === "ringing") {
      updateOnlineStatus(updatedProfile, status);
    }
    
    playNotificationClick();
  };
 
  // Gabungkan Profil Default dan Profil Custom (Mendukung override profil default)
  const allProfiles = ELDER_PROFILES.map(p => {
    const custom = customProfiles.find(cp => cp.id === p.id);
    return custom || p;
  }).concat(customProfiles.filter(cp => !ELDER_PROFILES.some(ep => ep.id === cp.id)));

  // JIKA BELUM PILIH PROFIL (Tampilan Awal Pemilihan Lansia untuk Demo)
  if (!selectedProfile) {
    return (
      <div className="min-h-screen bg-lansia-bg text-lansia-navy p-6 md:p-12 flex flex-col justify-center items-center">
        <div className="max-w-4xl w-full text-center bg-white/95 backdrop-blur border border-orange-250/60 rounded-[2rem] p-8 md:p-10 shadow-xl">
          
          {showRegisterForm ? (
            /* TAMPILAN FORM PENDAFTARAN PROFIL BARU */
            <div>
              <h1 className="text-3xl font-extrabold font-display mb-2 text-slate-800">
                ✍️ {t("elder_register_title")}
              </h1>
              <p className="text-base font-semibold text-slate-500 mb-8">
                {t("elder_register_desc")}
              </p>
 
              <form onSubmit={handleRegisterProfile} className="text-left space-y-6 max-w-2xl mx-auto">
                {/* Pilihan Avatar */}
                <div>
                  <label className="block text-lg font-bold text-slate-700 mb-3">{t("elder_label_avatar")}</label>
                  <div className="flex gap-4 flex-wrap">
                    {["👴", "👵", "👨‍🦳", "👩‍🦳", "🧔", "👩"].map((emoji) => {
                      const imagePath = getAvatarPath(emoji);
                      return (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => {
                            setRegAvatar(emoji);
                            playNotificationClick();
                          }}
                          className={`w-16 h-16 rounded-full overflow-hidden relative aspect-square border-2 transition-all active:scale-95 flex items-center justify-center p-0 cursor-pointer ${
                            regAvatar === emoji
                              ? "border-orange-500 shadow-md ring-2 ring-orange-500/20 scale-105"
                              : "border-slate-200 bg-white hover:border-orange-400/60"
                          }`}
                        >
                          <Image
                            src={imagePath}
                            alt="Avatar opsi"
                            width={64}
                            height={64}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
 
                {/* Input Nama */}
                <div>
                  <label className="block text-lg font-bold text-slate-700 mb-1.5" htmlFor="name">{t("elder_label_name")}</label>
                  <input
                    type="text"
                    id="name"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Contoh: Kakek Sukardi"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-850 transition-all"
                    required
                  />
                </div>
 
                {/* Input Usia */}
                <div>
                  <label className="block text-lg font-bold text-slate-700 mb-1.5" htmlFor="age">{t("elder_label_age")}</label>
                  <input
                    type="number"
                    id="age"
                    value={regAge}
                    onChange={(e) => setRegAge(e.target.value)}
                    placeholder="Contoh: 76"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-850 transition-all"
                    required
                  />
                </div>
 
                {/* Input Minat / Topik Cerita */}
                <div>
                  <label className="block text-lg font-bold text-slate-700 mb-1.5" htmlFor="topic">{t("elder_label_topic")}</label>
                  <textarea
                    id="topic"
                    value={regTopic}
                    onChange={(e) => setRegTopic(e.target.value)}
                    placeholder="Contoh: Masa kecil di desa, kerajinan kayu, resep kue..."
                    rows="3"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-850 transition-all"
                    required
                  />
                </div>
 
                {/* Tombol Aksi Form */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-lansia-primary hover:bg-lansia-primary-hover text-white py-4 px-6 rounded-xl font-bold text-lg shadow-md active:scale-98 transition-all text-center cursor-pointer"
                  >
                    {t("elder_save_btn")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowRegisterForm(false);
                      playNotificationClick();
                    }}
                    className="bg-white hover:bg-slate-50 text-slate-700 py-4 px-6 rounded-xl border border-slate-300 font-bold text-lg shadow-sm active:scale-98 transition-all cursor-pointer"
                  >
                    {t("elder_back_btn")}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* TAMPILAN UTAMA DAFTAR PILIH PROFIL */
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold font-display leading-tight mb-3 text-slate-800">
                👵 {t("elder_welcome")} 👴
              </h1>
              <p className="text-lg font-semibold mb-8 text-slate-500">
                {t("elder_select_hint")}
              </p>
 
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {allProfiles.map((profile) => (
                  <button
                    key={profile.id}
                    onClick={() => {
                      setSelectedProfile(profile);
                      playNotificationClick();
                    }}
                    className="w-full flex items-center gap-5 p-5 bg-white border border-slate-200/80 rounded-2xl hover:border-orange-400 hover:bg-orange-50/10 active:scale-[0.98] transition-all text-left shadow-sm hover:shadow-md cursor-pointer group"
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden relative aspect-square bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <Image
                        src={getAvatarPath(profile.avatar)}
                        alt={`Potret ${profile.name}`}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-slate-800">{profile.name}</h3>
                      <p className="text-sm text-slate-500 font-medium mt-1 line-clamp-1">Topik: {profile.topic}</p>
                      <div className="flex gap-2 items-center mt-2.5">
                        <span className="text-xs bg-orange-100/60 text-orange-800 font-bold px-2.5 py-0.5 rounded-full w-fit">
                          Usia: {profile.age} Tahun
                        </span>
                        {profile.id.toString().startsWith("custom-") && (
                          <span className="text-xs bg-purple-100/60 text-purple-800 font-bold px-2.5 py-0.5 rounded-full w-fit">
                            Profil Kustom
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
 
              {/* Tombol Daftarkan Profil Baru */}
              <div className="mt-8 border-t border-slate-250/60 pt-6">
                <button
                  onClick={() => {
                    setShowRegisterForm(true);
                    playNotificationClick();
                  }}
                  className="w-full max-w-xl mx-auto bg-orange-50 hover:bg-orange-100/60 text-orange-950 py-4 px-6 rounded-2xl border border-orange-200 font-bold text-lg transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>➕</span>
                  <span className="font-bold">{t("elder_register_btn")}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // TAMPILAN PANGGILAN MASUK (RINGING STATE)
  if (status === "ringing") {
    return (
      <div className="min-h-screen bg-lansia-navy text-white p-6 flex flex-col justify-between animate-pulse-slow">
        {/* Ringing Visual Container */}
        <div className="flex-grow flex flex-col items-center justify-center text-center my-auto">
          <div className="w-32 h-32 rounded-full bg-grad-lansia border-4 border-white/80 flex items-center justify-center shadow-xl animate-ripple mb-6">
            <Phone className="w-14 h-14 text-white animate-bounce" />
          </div>
          
          <span className="text-lg tracking-wider font-extrabold text-amber-300 uppercase px-5 py-1.5 bg-amber-400/10 rounded-full border border-amber-300/30 mb-4">
            {t("elder_incoming_badge")}
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold font-display max-w-2xl px-4 leading-snug">
            {t("elder_incoming_title")}
          </h2>
          
          <div className="mt-6 bg-white/5 backdrop-blur border border-white/10 px-6 py-3 rounded-2xl max-w-md w-full">
            <p className="text-sm font-semibold opacity-75">{t("elder_incoming_caller")}</p>
            <p className="text-3xl font-black text-amber-300 mt-0.5">
              {incomingCallData?.volunteerName || "Kak Relawan"}
            </p>
          </div>
        </div>

        {/* Buttons Acceptance Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto w-full pb-8">
          {/* Tombol Terima (HIJAU MASIF) */}
          <button
            onClick={handleAcceptCall}
            className="flex items-center justify-center gap-3 bg-lansia-green hover:bg-lansia-green-hover text-white py-5 px-6 rounded-2xl border border-white/30 font-extrabold text-2xl md:text-3xl shadow-lg active:scale-95 transition-all cursor-pointer"
          >
            <Check className="w-8 h-8 stroke-[3]" />
            <span>{t("elder_incoming_accept")}</span>
          </button>

          {/* Tombol Lewati/Tolak (MERAH MASIF) */}
          <button
            onClick={handleRejectCall}
            className="flex items-center justify-center gap-3 bg-lansia-red hover:bg-lansia-red-hover text-white py-5 px-6 rounded-2xl border border-white/30 font-extrabold text-2xl md:text-3xl shadow-lg active:scale-95 transition-all cursor-pointer"
          >
            <PhoneOff className="w-8 h-8 stroke-[2.5]" />
            <span>{t("elder_incoming_reject")}</span>
          </button>
        </div>
      </div>
    );
  }

  // TAMPILAN UTAMA MODE LANSIA (IDLE & WAITING STATE)
  return (
    <div className="min-h-screen bg-lansia-bg text-lansia-navy flex flex-col justify-between p-6 md:p-10 font-sans">
      {/* Header Lansia */}
      <header className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 md:p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <span className="w-14 h-14 rounded-full overflow-hidden relative aspect-square bg-white border border-slate-200/80 flex items-center justify-center shadow-sm">
            <Image
              src={getAvatarPath(selectedProfile.avatar)}
              alt={`Potret ${selectedProfile.name}`}
              width={56}
              height={56}
              className="w-full h-full object-cover"
            />
          </span>
          <div>
            <p className="text-xs font-semibold text-slate-500">{t("elder_greeting")}</p>
            <h2 className="text-xl font-bold text-slate-800 leading-none mt-1">{selectedProfile.name}</h2>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setEditName(selectedProfile.name);
              setEditAge(selectedProfile.age.toString());
              setEditTopic(selectedProfile.topic);
              setEditAvatar(selectedProfile.avatar);
              setShowEditForm(true);
              playNotificationClick();
            }}
            className="text-sm font-bold bg-orange-50 hover:bg-orange-100 text-orange-950 px-4 py-2 rounded-xl border border-orange-200 active:scale-95 transition-all cursor-pointer"
          >
            Edit Profil
          </button>
          <button
            onClick={() => {
              setSelectedProfile(null);
              setStatus("idle");
              removeOnlineStatus(selectedProfile.id);
              playNotificationClick();
            }}
            className="text-sm font-bold bg-slate-50 hover:bg-slate-100 text-slate-700 px-4 py-2 rounded-xl border border-slate-200 active:scale-95 transition-all cursor-pointer"
          >
            {t("elder_logout")}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center my-8">
        {status === "idle" ? (
          /* TAMPILAN SEBELUM KONEKSI (TOMBOL MULAI BERCERITA RAKSASA) */
          <div className="text-center w-full max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-extrabold font-display mb-8 max-w-xl mx-auto leading-snug text-slate-800">
              {t("elder_question")}
            </h1>
            
            <button
              onClick={handleStartShare}
              className="w-full max-w-md bg-lansia-primary hover:bg-lansia-primary-hover text-white rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center gap-3 shadow-md transition-colors cursor-pointer mx-auto"
            >
              <span className="bg-white/20 p-3 rounded-full group-hover:scale-105 transition-transform">
                <Smile className="w-12 h-12 text-white" />
              </span>
              <span className="font-extrabold text-2xl md:text-3xl tracking-tight">{t("elder_start_btn")}</span>
            </button>
            
            <p className="text-sm font-semibold text-slate-400 mt-6">
              {t("elder_start_hint")}
            </p>
          </div>
        ) : (
          /* TAMPILAN SEDANG MENUNGGU PANGGILAN */
          <div className="text-center w-full max-w-xl ui-card p-8 md:p-10 relative mx-auto">
            <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Online</span>
            </div>

            <div className="w-20 h-20 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-6">
              <Radio className="w-9 h-9 text-lansia-primary" />
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold font-display mb-3 text-slate-800">
              {t("elder_waiting_title")}
            </h1>
            
            <p className="text-sm text-slate-550 font-semibold max-w-sm mx-auto mb-8 leading-relaxed">
              {t("elder_waiting_desc")}
            </p>

            <button
              onClick={handleCancelShare}
              className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-base px-8 py-2.5 rounded-xl active:scale-95 shadow-sm transition-all cursor-pointer"
            >
              {t("elder_cancel")}
            </button>
          </div>
        )}
      </main>

      {/* EDIT PROFILE MODAL */}
      {showEditForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6 text-left">
          <div className="bg-white border border-orange-200/60 rounded-[2rem] max-w-xl w-full p-8 shadow-2xl relative">
            <button
              onClick={() => {
                setShowEditForm(false);
                playNotificationClick();
              }}
              className="absolute top-6 right-6 p-2 text-slate-405 hover:text-slate-655 hover:bg-slate-50 rounded-xl transition-all cursor-pointer border-0"
            >
              <X className="w-6 h-6" />
            </button>
 
            <h2 className="text-2xl font-black text-slate-800 mb-2 font-display">⚙️ Edit Profil Lansia</h2>
            <p className="text-sm font-semibold text-slate-500 mb-6">Ubah data profil aktif Anda di bawah ini:</p>
 
            <form onSubmit={handleEditProfileSubmit} className="space-y-5 text-sm font-bold text-slate-700">
              {/* Pilihan Avatar */}
              <div>
                <label className="block mb-2">Pilih Gambar Profil (Avatar):</label>
                <div className="flex gap-3 flex-wrap">
                  {["👴", "👵", "👨‍🦳", "👩‍🦳", "🧔", "👩"].map((emoji) => {
                    const imagePath = getAvatarPath(emoji);
                    return (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => {
                          setEditAvatar(emoji);
                          playNotificationClick();
                        }}
                        className={`w-14 h-14 rounded-full overflow-hidden relative aspect-square border-2 transition-all active:scale-95 flex items-center justify-center p-0 cursor-pointer ${
                          editAvatar === emoji
                            ? "border-orange-500 shadow-md ring-2 ring-orange-500/20 scale-105"
                            : "border-slate-200 bg-white hover:border-orange-400/60"
                        }`}
                      >
                        <Image
                          src={imagePath}
                          alt="Avatar opsi"
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
 
              {/* Input Nama */}
              <div>
                <label className="block mb-1.5" htmlFor="edit-name">Nama Panggilan:</label>
                <input
                  type="text"
                  id="edit-name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-850"
                  required
                />
              </div>
 
              {/* Input Usia */}
              <div>
                <label className="block mb-1.5" htmlFor="edit-age">Usia (Tahun):</label>
                <input
                  type="number"
                  id="edit-age"
                  value={editAge}
                  onChange={(e) => setEditAge(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-850"
                  required
                />
              </div>
 
              {/* Input Minat */}
              <div>
                <label className="block mb-1.5" htmlFor="edit-topic">Topik Cerita / Minat Obrolan:</label>
                <textarea
                  id="edit-topic"
                  value={editTopic}
                  onChange={(e) => setEditTopic(e.target.value)}
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-850"
                  required
                />
              </div>
 
              <div className="flex gap-4 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-lansia-primary hover:bg-lansia-primary-hover text-white py-3.5 px-6 rounded-xl font-bold text-base shadow-md active:scale-98 transition-all cursor-pointer"
                >
                  Simpan Perubahan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditForm(false);
                    playNotificationClick();
                  }}
                  className="bg-white hover:bg-slate-50 text-slate-750 py-3.5 px-6 rounded-xl border border-slate-300 font-bold text-base shadow-sm active:scale-98 transition-all cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer Lansia */}
      <footer className="text-center bg-white/50 backdrop-blur border border-slate-200/60 rounded-xl py-3 font-semibold text-xs text-slate-400 mt-4">
        GenBridge • Didesain Khusus Agar Mudah Digunakan
      </footer>
    </div>
  );
}
