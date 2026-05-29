"use client";

import React, { useEffect, useRef, useState } from "react";
import { PhoneOff, Mic, MicOff, Video, VideoOff, Volume2, Clock, User, Heart, Star, Smile, Wifi, WifiOff } from "lucide-react";
import { useLanguage } from "../utils/useLanguage";
import { useWebRTC } from "../utils/useWebRTC";

export default function CallSession({ role, activeUser, partnerName, onEndCall, roomId }) {
  const { t, lang } = useLanguage();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [audioContext, setAudioContext] = useState(null);
  
  // Feedback states (Mood Tracker pasca panggilan)
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedMood, setSelectedMood] = useState("");
  
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  const {
    localStream,
    remoteStream,
    connectionState,
    isConnected,
    remoteUser,
    endCall: webrtcEndCall,
    toggleMute: webrtcToggleMute,
    toggleVideo: webrtcToggleVideo,
  } = useWebRTC({
    roomId: roomId || "genbridge-fallback-room",
    userName: activeUser || "User",
    role: role || "volunteer",
    enabled: !showFeedback,
  });

  // Web Audio API Beeps untuk Sound Effect
  const playBeep = (frequency, duration) => {
    try {
      const ctx = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      if (!audioContext) setAudioContext(ctx);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.log("Audio feedback error:", e);
    }
  };

  // Format durasi panggilan (MM:SS)
  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  // Timer Panggilan
  useEffect(() => {
    if (showFeedback) return; // Stop timer if feedback is showing
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [showFeedback]);

  // Attach local stream from WebRTC hook to video element
  useEffect(() => {
    if (localStream && localVideoRef.current) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  // Attach remote stream to remote video element
  useEffect(() => {
    if (remoteStream && remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  // Play beep on call start
  useEffect(() => {
    setTimeout(() => {
      playBeep(600, 0.15);
    }, 0);
    setTimeout(() => playBeep(800, 0.2), 150);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pemicu Selesai Panggilan
  const triggerEndCall = () => {
    playBeep(400, 0.3);
    webrtcEndCall();
    setShowFeedback(true);
  };

  // Submit Feedback
  const handleSubmitFeedback = (moodValue) => {
    try {
      // Simpan data mood ke localStorage untuk diakumulasi di halaman statistik /dampak
      const rawStats = localStorage.getItem("jembatan_generasi_mood_stats");
      const stats = rawStats ? JSON.parse(rawStats) : {
        stressedRelieved: 24, // default data
        stressedCalmed: 18,
        stressedSame: 5,
        elderHappy: 36,
        elderGlad: 12,
        elderSame: 3
      };

      if (role === "elderly") {
        if (moodValue === "very") stats.elderHappy = (stats.elderHappy || 0) + 1;
        else if (moodValue === "good") stats.elderGlad = (stats.elderGlad || 0) + 1;
        else stats.elderSame = (stats.elderSame || 0) + 1;
      } else {
        // Relawan / Stres Pemuda
        if (moodValue === "very") stats.stressedRelieved = (stats.stressedRelieved || 0) + 1;
        else if (moodValue === "good") stats.stressedCalmed = (stats.stressedCalmed || 0) + 1;
        else stats.stressedSame = (stats.stressedSame || 0) + 1;
      }

      localStorage.setItem("jembatan_generasi_mood_stats", JSON.stringify(stats));

      // Catat total menit bicara untuk statistik komersial
      const rawTotalMinutes = localStorage.getItem("jembatan_generasi_total_minutes");
      const totalMinutes = rawTotalMinutes ? parseInt(rawTotalMinutes) : 1420;
      const sessionMinutes = Math.max(1, Math.ceil(callDuration / 60));
      localStorage.setItem("jembatan_generasi_total_minutes", (totalMinutes + sessionMinutes).toString());

    } catch (e) {
      console.error("Gagal menyimpan statistik mood:", e);
    }

    // Akhiri panggilan dan kembali ke Dashboard
    onEndCall();
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    playBeep(isMuted ? 520 : 440, 0.08);
    webrtcToggleMute(newMuted);
  };

  const toggleVideo = () => {
    const newVideoOff = !isVideoOff;
    setIsVideoOff(newVideoOff);
    playBeep(isVideoOff ? 580 : 480, 0.08);
    webrtcToggleVideo(newVideoOff);
  };

  // SCREEN 1: MOOD TRACKER FEEDBACK (SURVEI PASCA PANGGULAN)
  if (showFeedback) {
    const isElder = role === "elderly";
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${
        isElder ? "bg-amber-50/50 text-slate-900" : "bg-slate-950 text-white"
      }`}>
        <div className={`max-w-md w-full p-8 rounded-[2rem] border shadow-xl text-center space-y-6 ${
          isElder 
            ? "bg-white border-orange-200" 
            : "bg-slate-900 border-slate-800"
        }`}>
          <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mx-auto text-rose-600">
            <Heart className="w-8 h-8 fill-rose-500 text-rose-500" />
          </div>

          <h3 className={`text-2xl font-extrabold ${isElder ? "text-slate-900" : "text-white"}`}>
            {t("call_feedback_title")}
          </h3>
          
          <div className={`p-4 rounded-2xl border text-sm text-left ${
            isElder ? "bg-orange-50/50 border-orange-100" : "bg-slate-950/40 border-slate-800/80"
          }`}>
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">{t("call_feedback_duration_label")}</span>
            <span className={`text-lg font-bold ${isElder ? "text-orange-950" : "text-indigo-400"}`}>
              {formatTime(callDuration)} {lang === "ID" ? "Menit" : lang === "ZH" ? "分钟" : lang === "FR" ? "Minutes" : lang === "RU" ? "Минут" : "Minutes"}
            </span>
          </div>

          <div className="space-y-4">
            <p className={`text-base font-bold leading-relaxed ${isElder ? "text-slate-700" : "text-slate-350"}`}>
              {isElder ? t("call_feedback_q_elder") : t("call_feedback_q_volunteer")}
            </p>

            {/* OPSI EMOSI LANSIA */}
            {isElder ? (
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => handleSubmitFeedback("very")}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-md"
                >
                  <span className="text-2xl">🥰</span>
                  <span>{t("call_feedback_e_opt1")}</span>
                </button>
                <button
                  onClick={() => handleSubmitFeedback("good")}
                  className="w-full bg-white hover:bg-amber-50 text-slate-800 border-2 border-orange-200 font-bold text-base py-4 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
                >
                  <span className="text-2xl">🙂</span>
                  <span>{t("call_feedback_e_opt2")}</span>
                </button>
                <button
                  onClick={() => handleSubmitFeedback("same")}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-base py-4 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
                >
                  <span className="text-2xl">😐</span>
                  <span>{t("call_feedback_e_opt3")}</span>
                </button>
              </div>
            ) : (
              /* OPSI EMOSI RELAWAN / PEMUDA STRES */
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => handleSubmitFeedback("very")}
                  className="w-full bg-grad-curhat hover:opacity-95 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg shadow-relawan-primary/10"
                >
                  <span className="text-2xl">😇</span>
                  <div className="text-left font-display">
                    <p className="text-sm font-extrabold leading-none">{t("call_feedback_v_opt1_title")}</p>
                    <p className="text-[10px] text-purple-200 mt-0.5">{t("call_feedback_v_opt1_desc")}</p>
                  </div>
                </button>
                <button
                  onClick={() => handleSubmitFeedback("good")}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold py-4 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
                >
                  <span className="text-2xl">😊</span>
                  <div className="text-left font-display">
                    <p className="text-sm font-extrabold leading-none">{t("call_feedback_v_opt2_title")}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{t("call_feedback_v_opt2_desc")}</p>
                  </div>
                </button>
                <button
                  onClick={() => handleSubmitFeedback("same")}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-slate-400 font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all text-xs border border-slate-800"
                >
                  <span className="text-xl">😐</span>
                  <span>{t("call_feedback_v_opt3")}</span>
                </button>
              </div>
            )}
          </div>
          
          <p className="text-[10px] text-slate-500 leading-relaxed max-w-xs mx-auto">
            {t("call_feedback_note")}
          </p>
        </div>
      </div>
    );
  }

  // SCREEN 2: TAMPILAN PANGGILAN LANSIA (Aksesibilitas Ekstrim)
  if (role === "elderly") {
    return (
      <div className="flex flex-col min-h-screen bg-amber-50 text-slate-900 px-6 py-8 justify-between">
        {/* Header Mode Lansia */}
        <div className="text-center bg-white border border-orange-200/80 rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold leading-tight">
            {t("call_elder_talking_with")}
          </h2>
          <p className="text-4xl font-extrabold text-orange-650 tracking-wide mt-2">
            {partnerName || "Teman Relawan"}
          </p>
          <div className="flex items-center justify-center gap-3 mt-4 text-xl font-bold bg-slate-50 border border-slate-200/60 w-fit mx-auto px-6 py-1.5 rounded-full">
            <Clock className="w-6 h-6 text-orange-600 animate-pulse" />
            <span>{t("call_duration")} {formatTime(callDuration)}</span>
          </div>
        </div>

        {/* Video / Feed Panggilan */}
        <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
          {/* Layar Relawan (Teman Cerita) — Remote stream */}
          <div className="relative rounded-2xl bg-slate-900 overflow-hidden shadow-lg min-h-[300px] flex items-center justify-center border border-slate-800">
            {remoteStream ? (
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-center p-8 z-0">
                <div className="w-28 h-28 rounded-full bg-orange-600 border-4 border-white flex items-center justify-center shadow-lg mb-6 animate-pulse">
                  <User className="w-16 h-16 text-white" />
                </div>
                <p className="text-2xl font-bold text-white">{partnerName}</p>
                
                {/* Simulated Wave */}
                <div className="mt-4 flex gap-1 justify-center items-end h-8">
                  <div className="w-1.5 bg-orange-500 rounded-full animate-[pulse_1s_infinite_0s] h-6"></div>
                  <div className="w-1.5 bg-orange-500 rounded-full animate-[pulse_1s_infinite_0.15s] h-10"></div>
                  <div className="w-1.5 bg-orange-500 rounded-full animate-[pulse_1s_infinite_0.3s] h-8"></div>
                  <div className="w-1.5 bg-orange-500 rounded-full animate-[pulse_1s_infinite_0.45s] h-11"></div>
                </div>
                <p className="text-white/80 font-semibold mt-4 text-lg">
                  {isConnected ? t("call_listening") : (lang === "ID" ? "Menunggu koneksi..." : "Waiting for connection...")}
                </p>
              </div>
            )}
            <div className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow flex items-center gap-1.5">
              {isConnected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {t("call_label_partner")}
            </div>
          </div>

          {/* Layar Lansia (Diri Sendiri) — Local stream */}
          <div className="relative rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-lg min-h-[300px] flex items-center justify-center">
            {localStream && !isVideoOff ? (
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
            ) : (
              <div className="flex flex-col items-center p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mb-4 border border-slate-200">
                  <User className="w-12 h-12 text-slate-400" />
                </div>
                <p className="text-xl font-bold">{t("call_label_user")}</p>
                <p className="text-sm text-slate-500 max-w-[220px] mt-1">{t("call_camera_not_allowed")}</p>
              </div>
            )}
            <div className="absolute top-4 left-4 bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow">
              {t("call_label_user")}
            </div>
          </div>
        </div>

        {/* Kontrol Panggilan Masif untuk Lansia */}
        <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto w-full">
          {/* Tombol Suara (Mute) */}
          <button
            onClick={toggleMute}
            className={`flex flex-col items-center justify-center py-5 px-4 rounded-2xl border font-bold text-lg transition-all shadow-md active:scale-95 cursor-pointer ${
              isMuted
                ? "bg-amber-100 text-slate-900 border-amber-400"
                : "bg-white text-slate-900 border-slate-250 hover:bg-slate-50"
            }`}
          >
            {isMuted ? (
              <>
                <MicOff className="w-10 h-10 text-rose-600 mb-2 stroke-[2.5]" />
                <span>{t("call_mic_off")}</span>
              </>
            ) : (
              <>
                <Mic className="w-10 h-10 text-emerald-600 mb-2 stroke-[2.5]" />
                <span>{t("call_mic_on")}</span>
              </>
            )}
          </button>

          {/* Tombol Selesai */}
          <button
            onClick={triggerEndCall}
            className="flex flex-col items-center justify-center bg-rose-600 hover:bg-rose-700 text-white py-5 px-4 rounded-2xl font-bold text-xl transition-all shadow-lg active:scale-95 cursor-pointer"
          >
            <PhoneOff className="w-12 h-12 mb-2 stroke-[2.5]" />
            <span>{t("call_btn_end")}</span>
          </button>

          {/* Tombol Kamera */}
          <button
            onClick={toggleVideo}
            className={`flex flex-col items-center justify-center py-5 px-4 rounded-2xl border font-bold text-lg transition-all shadow-md active:scale-95 cursor-pointer ${
              isVideoOff
                ? "bg-amber-100 text-slate-900 border-amber-400"
                : "bg-white text-slate-900 border-slate-250 hover:bg-slate-50"
            }`}
          >
            {isVideoOff ? (
              <>
                <VideoOff className="w-10 h-10 text-rose-600 mb-2 stroke-[2.5]" />
                <span>{t("call_video_off")}</span>
              </>
            ) : (
              <>
                <Video className="w-10 h-10 text-emerald-600 mb-2 stroke-[2.5]" />
                <span>{t("call_video_on")}</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  // SCREEN 3: TAMPILAN RELAWAN (Modern, Clean, Sleek UI)
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white">
      {/* Navbar Minimalis */}
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-sm font-semibold tracking-wider text-purple-400">{t("call_status_sync")}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700 text-sm font-mono text-slate-350">
            <Clock className="w-4 h-4 text-purple-450" />
            <span>{t("call_duration")} {formatTime(callDuration)}</span>
          </div>
        </div>
      </header>

      {/* Grid Video Call */}
      <main className="flex-grow p-6 flex flex-col justify-center max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 aspect-video max-h-[600px] w-full">
          {/* Lansia Remote View */}
          <div className="relative rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 shadow-2xl flex items-center justify-center">
            {remoteStream ? (
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-8 z-10 flex flex-col items-center">
                <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-700 bg-relawan-primary shadow-lg">
                  <span className="text-white text-4xl font-extrabold select-none">
                    {partnerName ? partnerName.charAt(0) : "L"}
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-display text-white">{partnerName || "Kakek Budi"}</h3>
                <p className="text-sm text-purple-400 font-semibold mt-1">
                  {isConnected ? t("call_listening") : (lang === "ID" ? "Menunggu koneksi..." : "Waiting for connection...")}
                </p>
                
                {/* Simulated sound waves */}
                <div className="mt-6 flex gap-1 items-end justify-center h-8">
                  <div className="w-1 bg-purple-500 rounded-full animate-[pulse_1.2s_infinite_0s] h-6"></div>
                  <div className="w-1 bg-teal-450 rounded-full animate-[pulse_1.2s_infinite_0.15s] h-10"></div>
                  <div className="w-1 bg-purple-500 rounded-full animate-[pulse_1.2s_infinite_0.3s] h-8"></div>
                  <div className="w-1 bg-teal-450 rounded-full animate-[pulse_1.2s_infinite_0.45s] h-12"></div>
                </div>
              </div>
            )}
            
            <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur border border-slate-800 px-4 py-1.5 rounded-full text-xs font-bold text-slate-350 flex items-center gap-1.5">
              {isConnected ? <Wifi className="w-3 h-3 text-emerald-400" /> : <WifiOff className="w-3 h-3 text-amber-400" />}
              {t("call_remote_elder")}
            </div>
            
            <div className="absolute bottom-4 right-4 bg-black/60 p-2 rounded-full">
              <Volume2 className="w-4 h-4 text-purple-400" />
            </div>
          </div>

          {/* Relawan Local View */}
          <div className="relative rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 shadow-2xl flex items-center justify-center">
            {localStream && !isVideoOff ? (
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
            ) : (
              <div className="text-center p-6 text-slate-400">
                <div className="w-20 h-20 rounded-full bg-slate-850 flex items-center justify-center mx-auto mb-3 border border-slate-800">
                  <User className="w-10 h-10 text-slate-600" />
                </div>
                <p className="text-sm font-semibold">{t("call_video_off_overlay")}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t("call_camera_not_allowed")}</p>
              </div>
            )}
            
            <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur border border-slate-800 px-4 py-1.5 rounded-full text-xs font-bold text-slate-350">
              {t("call_local_you")}
            </div>
          </div>
        </div>

        {/* Bar Kontrol */}
        <div className="flex justify-center items-center gap-6 mt-8">
          <button
            onClick={toggleMute}
            className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer ${
              isMuted
                ? "bg-rose-500/20 text-rose-550 border-rose-500/40 hover:bg-rose-500/30"
                : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
            }`}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>

          <button
            onClick={triggerEndCall}
            className="px-8 h-14 rounded-full bg-lansia-red hover:bg-lansia-red-hover text-white font-bold tracking-wide flex items-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-lansia-red/30 cursor-pointer"
          >
            <PhoneOff className="w-5 h-5" />
            <span>{t("call_btn_end_modern")}</span>
          </button>

          <button
            onClick={toggleVideo}
            className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer ${
              isVideoOff
                ? "bg-rose-500/20 text-rose-550 border-rose-500/40 hover:bg-rose-500/30"
                : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
            }`}
          >
            {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
          </button>
        </div>
      </main>
    </div>
  );
}
