"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Heart, Sparkles, RefreshCw, ArrowLeft, HeartHandshake, 
  Smile, MessageSquare, Send, CheckCircle2, ShieldCheck,
  MapPin, Building2, Map, Users, Tablet
} from "lucide-react";
import ElderlyDashboard from "../components/ElderlyDashboard";
import VolunteerDashboard from "../components/VolunteerDashboard";
import CallSession from "../components/CallSession";
import Navbar from "../components/Navbar";
import { useLanguage } from "../utils/useLanguage";

const PROVINCE_CAPITALS = {
  "Aceh": "Banda Aceh",
  "Sumatera Utara": "Medan",
  "Sumatera Barat": "Padang",
  "Riau": "Pekanbaru",
  "Kepulauan Riau": "Tanjungpinang",
  "Jambi": "Jambi",
  "Sumatera Selatan": "Palembang",
  "Bangka Belitung": "Pangkalpinang",
  "Bengkulu": "Bengkulu",
  "Lampung": "Bandar Lampung",
  "DKI Jakarta": "Jakarta",
  "Jawa Barat": "Bandung",
  "Banten": "Serang",
  "Jawa Tengah": "Semarang",
  "DI Yogyakarta": "Yogyakarta",
  "Jawa Timur": "Surabaya",
  "Bali": "Denpasar",
  "Nusa Tenggara Barat": "Mataram",
  "Nusa Tenggara Timur": "Kupang",
  "Kalimantan Barat": "Pontianak",
  "Kalimantan Tengah": "Palangkaraya",
  "Kalimantan Selatan": "Banjarmasin",
  "Kalimantan Timur": "Samarinda",
  "Kalimantan Utara": "Tanjung Selor",
  "Sulawesi Utara": "Manado",
  "Gorontalo": "Gorontalo",
  "Sulawesi Tengah": "Palu",
  "Sulawesi Barat": "Mamuju",
  "Sulawesi Selatan": "Makassar",
  "Sulawesi Tenggara": "Kendari",
  "Maluku": "Ambon",
  "Maluku Utara": "Sofifi",
  "Papua Barat": "Manokwari",
  "Papua": "Jayapura",
  "Papua Tengah": "Nabire",
  "Papua Pegunungan": "Wamena",
  "Papua Selatan": "Merauke",
  "Papua Barat Daya": "Sorong"
};

const REAL_PANTISES_DATABASE = {
  "Aceh": [
    { name: "UPTD Rumoh Sejahtera Geunaseh Syarifah", distance: "1.8 km", address: "Banda Aceh, Aceh", activeElders: 8, tablets: 2 },
    { name: "Panti Jompo Darussa'adah", distance: "3.5 km", address: "Aceh Besar, Aceh", activeElders: 5, tablets: 1 }
  ],
  "Sumatera Utara": [
    { name: "Panti Jompo Karya Kasih Medan", distance: "2.3 km", address: "Medan Johor, Medan, Sumatera Utara", activeElders: 11, tablets: 3 },
    { name: "UPT Pelayanan Sosial Lanjut Usia Binjai", distance: "5.1 km", address: "Binjai Timur, Binjai, Sumatera Utara", activeElders: 9, tablets: 2 }
  ],
  "Sumatera Barat": [
    { name: "Panti Sosial Tresna Werdha Sabai Nan Aluih", distance: "2.7 km", address: "Sicincin, Padang Pariaman, Sumatera Barat", activeElders: 7, tablets: 2 },
    { name: "Panti Wreda Wisma Kasih Padang", distance: "4.2 km", address: "Padang Barat, Padang, Sumatera Barat", activeElders: 5, tablets: 1 }
  ],
  "Riau": [
    { name: "Panti Sosial Tresna Werdha Khusnul Khotimah", distance: "1.9 km", address: "Pekanbaru, Riau", activeElders: 8, tablets: 2 }
  ],
  "Kepulauan Riau": [
    { name: "Rumah Bahagia Bintan", distance: "3.4 km", address: "Gunung Kijang, Bintan, Kepulauan Riau", activeElders: 6, tablets: 2 },
    { name: "Panti Lanjut Usia Miftahul Ulum", distance: "4.8 km", address: "Tanjungpinang, Kepulauan Riau", activeElders: 4, tablets: 1 }
  ],
  "Jambi": [
    { name: "Panti Sosial Tresna Werdha Budi Luhur", distance: "2.1 km", address: "Kota Baru, Jambi", activeElders: 7, tablets: 2 }
  ],
  "Sumatera Selatan": [
    { name: "Panti Sosial Tresna Werdha Teratai Palembang", distance: "2.4 km", address: "Sukarami, Palembang, Sumatera Selatan", activeElders: 10, tablets: 3 }
  ],
  "Bangka Belitung": [
    { name: "Panti Jompo Siti Anna Pangkalpinang", distance: "1.5 km", address: "Pangkalpinang, Bangka Belitung", activeElders: 6, tablets: 2 }
  ],
  "Bengkulu": [
    { name: "Panti Sosial Tresna Werdha Bengkulu", distance: "2.6 km", address: "Gading Cempaka, Bengkulu", activeElders: 5, tablets: 1 }
  ],
  "Lampung": [
    { name: "Panti Sosial Tresna Werdha Tresna Asih", distance: "3.1 km", address: "Natar, Lampung Selatan, Lampung", activeElders: 9, tablets: 3 }
  ],
  "DKI Jakarta": [
    { name: "Panti Sosial Tresna Werdha Budi Mulia 1", distance: "1.2 km", address: "Cipayung, Jakarta Timur, DKI Jakarta", activeElders: 14, tablets: 4 },
    { name: "Panti Sosial Tresna Werdha Budi Mulia 3", distance: "2.8 km", address: "Cilandak, Jakarta Selatan, DKI Jakarta", activeElders: 12, tablets: 3 },
    { name: "Sasana Tresna Werdha RIA Pembangunan", distance: "4.5 km", address: "Cibubur, Jakarta Timur, DKI Jakarta", activeElders: 9, tablets: 3 }
  ],
  "Jawa Barat": [
    { name: "Panti Wreda Senjarawi Bandung", distance: "1.5 km", address: "Coblong, Bandung, Jawa Barat", activeElders: 10, tablets: 3 },
    { name: "Panti Sosial Tresna Werdha Ciparay", distance: "3.1 km", address: "Ciparay, Bandung, Jawa Barat", activeElders: 8, tablets: 2 }
  ],
  "Banten": [
    { name: "Panti Wreda Marfati Tangerang", distance: "2.0 km", address: "Neglasari, Tangerang, Banten", activeElders: 9, tablets: 3 },
    { name: "Panti Sosial Tresna Werdha Budi Mulia 2", distance: "4.3 km", address: "Cipondoh, Tangerang, Banten", activeElders: 7, tablets: 2 }
  ],
  "Jawa Tengah": [
    { name: "Panti Wreda Pengayoman Semarang", distance: "2.1 km", address: "Semarang Barat, Semarang, Jawa Tengah", activeElders: 8, tablets: 2 },
    { name: "Panti Pelayanan Sosial Lanjut Usia Sudagaran", distance: "4.7 km", address: "Banyumas, Jawa Tengah", activeElders: 6, tablets: 2 }
  ],
  "DI Yogyakarta": [
    { name: "BPSTW Unit Abiyoso Sleman", distance: "1.9 km", address: "Pakem, Sleman, DI Yogyakarta", activeElders: 11, tablets: 3 },
    { name: "BPSTW Unit Budi Luhur Bantul", distance: "3.5 km", address: "Kasihan, Bantul, DI Yogyakarta", activeElders: 8, tablets: 2 }
  ],
  "Jawa Timur": [
    { name: "Panti Wreda Hargo Dedali Surabaya", distance: "1.9 km", address: "Manyar Sabrangan, Surabaya, Jawa Timur", activeElders: 12, tablets: 4 },
    { name: "UPT Pelayanan Sosial Lanjut Usia Pasuruan", distance: "4.2 km", address: "Pasuruan, Jawa Timur", activeElders: 7, tablets: 2 }
  ],
  "Bali": [
    { name: "Panti Sosial Tresna Werdha Wana Seraya Denpasar", distance: "2.4 km", address: "Kesiman, Denpasar Timur, Denpasar, Bali", activeElders: 8, tablets: 2 },
    { name: "Panti Jompo Syailendra Badung", distance: "4.1 km", address: "Mengwi, Badung, Bali", activeElders: 5, tablets: 1 }
  ],
  "Nusa Tenggara Barat": [
    { name: "Panti Sosial Tresna Werdha Nirwana Puri Mataram", distance: "2.2 km", address: "Mataram, Nusa Tenggara Barat", activeElders: 7, tablets: 2 }
  ],
  "Nusa Tenggara Timur": [
    { name: "Panti Sosial Tresna Werdha Budi Agung Kupang", distance: "3.0 km", address: "Oebobo, Kupang, Nusa Tenggara Timur", activeElders: 6, tablets: 2 }
  ],
  "Kalimantan Barat": [
    { name: "Panti Sosial Tresna Werdha Mulia Dharma", distance: "1.6 km", address: "Pontianak Kota, Pontianak, Kalimantan Barat", activeElders: 9, tablets: 3 },
    { name: "Panti Jompo Graha Kasih Wreda", distance: "3.2 km", address: "Pontianak Selatan, Pontianak, Kalimantan Barat", activeElders: 5, tablets: 2 }
  ],
  "Kalimantan Tengah": [
    { name: "Panti Sosial Tresna Werdha Sinta Rangkang", distance: "2.8 km", address: "Jekan Raya, Palangkaraya, Kalimantan Tengah", activeElders: 6, tablets: 2 }
  ],
  "Kalimantan Selatan": [
    { name: "Panti Sosial Tresna Werdha Budi Sejahtera", distance: "3.5 km", address: "Landasan Ulin, Banjarbaru, Kalimantan Selatan", activeElders: 8, tablets: 2 }
  ],
  "Kalimantan Timur": [
    { name: "Panti Sosial Tresna Werdha Nirwana Puri Samarinda", distance: "2.4 km", address: "Samarinda Ulu, Samarinda, Kalimantan Timur", activeElders: 9, tablets: 3 }
  ],
  "Kalimantan Utara": [
    { name: "Panti Asuhan Lanjut Usia Tarakan", distance: "4.0 km", address: "Tarakan, Kalimantan Utara", activeElders: 5, tablets: 1 }
  ],
  "Sulawesi Utara": [
    { name: "Panti Sosial Tresna Werdha Wene Pineleng", distance: "3.2 km", address: "Pineleng, Minahasa, Sulawesi Utara", activeElders: 7, tablets: 2 }
  ],
  "Gorontalo": [
    { name: "Panti Jompo Tresna Werdha Ilomata Gorontalo", distance: "2.5 km", address: "Kota Timur, Gorontalo", activeElders: 6, tablets: 2 }
  ],
  "Sulawesi Tengah": [
    { name: "Panti Sosial Tresna Werdha Wana Manggala Palu", distance: "3.1 km", address: "Palu Selatan, Palu, Sulawesi Tengah", activeElders: 7, tablets: 2 }
  ],
  "Sulawesi Barat": [
    { name: "Panti Jompo Lanjut Usia Mamuju", distance: "3.8 km", address: "Simboro, Mamuju, Sulawesi Barat", activeElders: 4, tablets: 1 }
  ],
  "Sulawesi Selatan": [
    { name: "Panti Sosial Tresna Werdha Gau Mabaji Gowa", distance: "2.9 km", address: "Bontomarannu, Gowa, Sulawesi Selatan", activeElders: 10, tablets: 3 },
    { name: "Panti Jompo Theyston Makassar", distance: "4.5 km", address: "Panakkukang, Makassar, Sulawesi Selatan", activeElders: 6, tablets: 2 }
  ],
  "Sulawesi Tenggara": [
    { name: "Panti Sosial Tresna Werdha Minaula Kendari", distance: "2.1 km", address: "Ranomeeto, Kendari, Sulawesi Tenggara", activeElders: 8, tablets: 2 }
  ],
  "Maluku": [
    { name: "Panti Sosial Tresna Werdha Inakaka Ambon", distance: "3.3 km", address: "Baguala, Ambon, Maluku", activeElders: 6, tablets: 2 }
  ],
  "Maluku Utara": [
    { name: "Panti Sosial Tresna Werdha Sofifi", distance: "2.7 km", address: "Sofifi, Maluku Utara", activeElders: 5, tablets: 1 }
  ],
  "Papua Barat": [
    { name: "Panti Jompo Manokwari", distance: "4.2 km", address: "Manokwari, Papua Barat", activeElders: 4, tablets: 1 }
  ],
  "Papua": [
    { name: "Panti Sosial Tresna Werdha Jayapura", distance: "3.6 km", address: "Muara Tami, Jayapura, Papua", activeElders: 6, tablets: 2 }
  ],
  "Papua Tengah": [
    { name: "Panti Sosial Lanjut Usia Nabire", distance: "4.5 km", address: "Nabire, Papua Tengah", activeElders: 4, tablets: 1 }
  ],
  "Papua Pegunungan": [
    { name: "Panti Sosial Lanjut Usia Wamena", distance: "5.0 km", address: "Wamena, Papua Pegunungan", activeElders: 3, tablets: 1 }
  ],
  "Papua Selatan": [
    { name: "Panti Sosial Lanjut Usia Merauke", distance: "4.2 km", address: "Merauke, Papua Selatan", activeElders: 4, tablets: 1 }
  ],
  "Papua Barat Daya": [
    { name: "Panti Jompo Sorong", distance: "3.8 km", address: "Sorong, Papua Barat Daya", activeElders: 5, tablets: 1 }
  ]
};

const LOADING_QUOTES = [
  "“Mendengar adalah cara paling tulus untuk mencintai seseorang.”",
  "“Kebijaksanaan masa lalu adalah lentera terbaik untuk masa depan.”",
  "“Setiap cerita sederhana adalah jembatan hangat bagi jiwa yang sepi.”",
  "“Menghubungkan ketulusan kaum muda dengan keteduhan para sesepuh.”",
  "“Di GenBridge, setiap suara didengar dan setiap cerita dihargai.”"
];

export default function Home() {
  const { lang, changeLanguage, t } = useLanguage();
  const [activeView, setActiveView] = useState("landing"); // landing, elderly, volunteer
  const [inCall, setInCall] = useState(false);
  const [callSessionData, setCallSessionData] = useState({
    volunteerName: "",
    elderName: "",
    role: "",
    roomId: ""
  });
  const [showDemoPanel, setShowDemoPanel] = useState(true);

  // States untuk Form Saran & Masukan (Feedback)
  const [suggestionName, setSuggestionName] = useState("");
  const [suggestionEmail, setSuggestionEmail] = useState("");
  const [suggestionText, setSuggestionText] = useState("");
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);

  // States untuk Loading Screen Transisi
  const [isLoading, setIsLoading] = useState(true);
  const [fadeLoading, setFadeLoading] = useState(false);
  const [loadingQuote, setLoadingQuote] = useState("");

  // States untuk Lokasi & Panti Terdekat
  const [userLocation, setUserLocation] = useState(null);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [gpsCoords, setGpsCoords] = useState(null);
  const [selectedPantiIndex, setSelectedPantiIndex] = useState(0);

  const INDONESIAN_PROVINCES = [
    "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", 
    "Jambi", "Sumatera Selatan", "Bangka Belitung", "Bengkulu", "Lampung", 
    "DKI Jakarta", "Jawa Barat", "Banten", "Jawa Tengah", "DI Yogyakarta", 
    "Jawa Timur", "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur", 
    "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", 
    "Kalimantan Utara", "Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", 
    "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara", "Maluku", 
    "Maluku Utara", "Papua Barat", "Papua", "Papua Tengah", "Papua Pegunungan", 
    "Papua Selatan", "Papua Barat Daya"
  ];
 
  const handleDetectLocation = () => {
    setIsDetectingLocation(true);
    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setGpsCoords({ lat: latitude.toFixed(4), lon: longitude.toFixed(4) });
          setUserLocation("Lokasi Saya (Terdeteksi via GPS)");
          setIsDetectingLocation(false);
        },
        (error) => {
          console.warn("Geolocation error:", error);
          setUserLocation("Lokasi Saya (Simulasi GPS)");
          setGpsCoords({ lat: "-6.2088", lon: "106.8456" });
          setIsDetectingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setUserLocation("Lokasi Saya (Simulasi GPS)");
      setGpsCoords({ lat: "-6.2088", lon: "106.8456" });
      setIsDetectingLocation(false);
    }
  };

  const hash = (str) => {
    let h = 0;
    if (!str) return h;
    for (let i = 0; i < str.length; i++) {
      h = str.charCodeAt(i) + ((h << 5) - h);
    }
    return Math.abs(h);
  };

  // Koordinat pusat tiap provinsi untuk mencocokkan GPS ke provinsi terdekat
  const PROVINCE_CENTROIDS = {
    "Aceh": { lat: 5.5483, lon: 95.3238 },
    "Sumatera Utara": { lat: 2.1154, lon: 99.5451 },
    "Sumatera Barat": { lat: -0.7399, lon: 100.8000 },
    "Riau": { lat: 1.7050, lon: 101.4478 },
    "Kepulauan Riau": { lat: 3.9457, lon: 108.1429 },
    "Jambi": { lat: -1.4852, lon: 102.4381 },
    "Sumatera Selatan": { lat: -3.3194, lon: 103.9144 },
    "Bangka Belitung": { lat: -2.7411, lon: 106.4406 },
    "Bengkulu": { lat: -3.5778, lon: 102.3464 },
    "Lampung": { lat: -4.5586, lon: 105.4068 },
    "DKI Jakarta": { lat: -6.2088, lon: 106.8456 },
    "Jawa Barat": { lat: -6.9175, lon: 107.6191 },
    "Banten": { lat: -6.4058, lon: 106.0640 },
    "Jawa Tengah": { lat: -7.1510, lon: 110.1403 },
    "DI Yogyakarta": { lat: -7.7956, lon: 110.3695 },
    "Jawa Timur": { lat: -7.5361, lon: 112.2384 },
    "Bali": { lat: -8.3405, lon: 115.0920 },
    "Nusa Tenggara Barat": { lat: -8.6529, lon: 117.3616 },
    "Nusa Tenggara Timur": { lat: -8.6574, lon: 121.0794 },
    "Kalimantan Barat": { lat: -0.2788, lon: 111.4753 },
    "Kalimantan Tengah": { lat: -1.6815, lon: 113.3824 },
    "Kalimantan Selatan": { lat: -3.0926, lon: 115.2838 },
    "Kalimantan Timur": { lat: 1.6407, lon: 116.4194 },
    "Kalimantan Utara": { lat: 3.0731, lon: 116.0414 },
    "Sulawesi Utara": { lat: 0.6247, lon: 123.9750 },
    "Gorontalo": { lat: 0.6999, lon: 122.4467 },
    "Sulawesi Tengah": { lat: -1.4300, lon: 121.4456 },
    "Sulawesi Barat": { lat: -2.8442, lon: 119.2321 },
    "Sulawesi Selatan": { lat: -3.6688, lon: 119.9741 },
    "Sulawesi Tenggara": { lat: -4.1449, lon: 122.1748 },
    "Maluku": { lat: -3.2385, lon: 130.1453 },
    "Maluku Utara": { lat: 1.5710, lon: 127.8088 },
    "Papua Barat": { lat: -1.3361, lon: 133.1747 },
    "Papua": { lat: -4.2699, lon: 138.0804 },
    "Papua Tengah": { lat: -3.5853, lon: 135.8000 },
    "Papua Pegunungan": { lat: -4.1000, lon: 138.9500 },
    "Papua Selatan": { lat: -7.4700, lon: 140.3000 },
    "Papua Barat Daya": { lat: -1.1320, lon: 131.5150 }
  };

  // Hitung jarak Haversine antara dua titik koordinat (km)
  const haversineDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // radius bumi dalam km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  // Cari provinsi terdekat dari koordinat GPS pengguna
  const findNearestProvince = (lat, lon) => {
    let nearest = "DKI Jakarta";
    let minDist = Infinity;
    for (const [province, centroid] of Object.entries(PROVINCE_CENTROIDS)) {
      const dist = haversineDistance(lat, lon, centroid.lat, centroid.lon);
      if (dist < minDist) {
        minDist = dist;
        nearest = province;
      }
    }
    return nearest;
  };

  const getPantiList = () => {
    if (!userLocation) return [];
    
    if (userLocation.startsWith("Lokasi Saya") && gpsCoords) {
      const userLat = parseFloat(gpsCoords.lat);
      const userLon = parseFloat(gpsCoords.lon);
      const nearestProv = findNearestProvince(userLat, userLon);
      const pantiList = REAL_PANTISES_DATABASE[nearestProv] || [];
      
      // Hitung ulang jarak perkiraan dari GPS pengguna ke setiap panti
      // Gunakan centroid provinsi + offset kecil sebagai perkiraan lokasi panti
      return pantiList.map((panti, idx) => {
        const provCentroid = PROVINCE_CENTROIDS[nearestProv];
        // Tambahkan offset kecil per panti agar jarak berbeda
        const pantiLat = provCentroid.lat + (idx * 0.008);
        const pantiLon = provCentroid.lon + (idx * 0.005);
        const distKm = haversineDistance(userLat, userLon, pantiLat, pantiLon);
        return {
          ...panti,
          distance: distKm < 1 ? `${(distKm * 1000).toFixed(0)} m` : `${distKm.toFixed(1)} km`,
          _province: nearestProv
        };
      }).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }
 
    return REAL_PANTISES_DATABASE[userLocation] || [];
  };

    // Inisialisasi Loading Screen
    useEffect(() => {
      const randomQuote = LOADING_QUOTES[Math.floor(Math.random() * LOADING_QUOTES.length)];
      setTimeout(() => {
        setLoadingQuote(randomQuote);
      }, 0);

      const fadeTimeout = setTimeout(() => {
        setFadeLoading(true);
      }, 1800);

      const finishTimeout = setTimeout(() => {
        setIsLoading(false);
      }, 2500);

      return () => {
        clearTimeout(fadeTimeout);
        clearTimeout(finishTimeout);
      };
    }, []);

    // Deteksi query parameter di URL pada saat komponen dimuat (client-side)
    useEffect(() => {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const role = params.get("role");
        if (role === "volunteer") {
          setTimeout(() => {
            setActiveView("volunteer");
          }, 0);
        } else if (role === "elderly") {
          setTimeout(() => {
            setActiveView("elderly");
          }, 0);
        }
      }
    }, []);

    // Reset indeks panti terpilih ketika lokasi berubah
    useEffect(() => {
      setTimeout(() => {
        setSelectedPantiIndex(0);
      }, 0);
    }, [userLocation]);

  // Sync status panggilan secara berkala dari localStorage
  useEffect(() => {
    const syncState = () => {
      try {
        const stored = localStorage.getItem("jembatan_generasi_call_state");
        if (stored) {
          const callState = JSON.parse(stored);
          if (callState.status === "connected") {
            if (!inCall) {
              setInCall(true);
              setCallSessionData({
                volunteerName: callState.volunteerName,
                elderName: callState.elderName,
                role: activeView === "elderly" ? "elderly" : "volunteer"
              });
            }
          } else if (callState.status === "idle" || !callState.status) {
            if (inCall) {
              setInCall(false);
            }
          }
        }
      } catch (err) {
        console.error(err);
      }
    };

    const interval = setInterval(syncState, 1000);
    window.addEventListener("storage", syncState);
    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", syncState);
    };
  }, [inCall, activeView]);

  // Handler Panggilan Dimulai
  const handleStartCall = (role, volunteerName, elderName) => {
    let roomId = `genbridge-${volunteerName}-${elderName}-${Date.now()}`.replace(/\s+/g, "-").toLowerCase();
    try {
      const stored = localStorage.getItem("jembatan_generasi_call_state");
      if (stored) {
        const state = JSON.parse(stored);
        if (state.channelName) roomId = state.channelName;
      }
    } catch (e) { /* ignore */ }
    setCallSessionData({ role, volunteerName, elderName, roomId });
    setInCall(true);
  };

  // Handler Panggilan Berakhir
  const handleEndCall = () => {
    setInCall(false);
    try {
      localStorage.setItem("jembatan_generasi_call_state", JSON.stringify({
        status: "idle",
        elderId: null,
        elderName: null,
        volunteerName: null
      }));
    } catch (e) {
      console.error(e);
    }
  };

  // Reset Semua State Simulasi Demo
  const handleResetDemo = () => {
    try {
      localStorage.removeItem("jembatan_generasi_call_state");
      localStorage.removeItem("jembatan_generasi_online_elders");
      localStorage.removeItem("jembatan_generasi_custom_elders");
      localStorage.removeItem("jembatan_generasi_mood_stats");
      localStorage.removeItem("jembatan_generasi_total_minutes");
      localStorage.removeItem("jembatan_generasi_suggestions");
      setInCall(false);
      setActiveView("landing");
      alert("Penyimpanan simulasi GenBridge berhasil dibersihkan!");
      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  };

  // Kirim Form Saran
  const handleSendSuggestion = (e) => {
    e.preventDefault();
    if (!suggestionText.trim()) {
      alert("Harap isi saran Anda!");
      return;
    }
    
    try {
      const stored = localStorage.getItem("jembatan_generasi_suggestions");
      const list = stored ? JSON.parse(stored) : [];
      list.push({
        id: Date.now(),
        name: suggestionName.trim() || "Anonim",
        email: suggestionEmail.trim() || "-",
        text: suggestionText.trim(),
        date: new Date().toLocaleDateString("id-ID")
      });
      localStorage.setItem("jembatan_generasi_suggestions", JSON.stringify(list));
    } catch (e) {
      console.error(e);
    }

    setSuggestionSubmitted(true);
    setSuggestionName("");
    setSuggestionEmail("");
    setSuggestionText("");
    
    setTimeout(() => {
      setSuggestionSubmitted(false);
    }, 4000);
  };

  if (isLoading) {
    return (
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8FAFC] transition-opacity duration-500 ${
          fadeLoading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="max-w-md w-full px-8 text-center space-y-8 flex flex-col items-center animate-fade-in">
          {/* Logo Jembatan GenBridge Berdenyut */}
          <div className="relative w-40 h-24 flex items-center justify-center">
            {/* Ping animation rings */}
            <div className="absolute w-24 h-24 rounded-full bg-relawan-primary/5 animate-ping duration-1000"></div>
            <div className="absolute w-32 h-32 rounded-full bg-lansia-primary/5 animate-ping duration-1000 delay-300"></div>
            
            {/* Center premium SVG logo */}
            <div className="w-32 h-16 relative z-10 animate-pulse flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 44 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="loadingLogoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D35F2D" />
                    <stop offset="100%" stopColor="#4F46E5" />
                  </linearGradient>
                  <filter id="loadingLogoShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#D35F2D" floodOpacity="0.25" />
                    <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#4F46E5" floodOpacity="0.25" />
                  </filter>
                </defs>
                <path d="M8 13 C 12 3, 32 3, 36 13" stroke="url(#loadingLogoGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none" filter="url(#loadingLogoShadow)"/>
                <circle cx="8" cy="13" r="5.5" fill="#D35F2D" filter="url(#loadingLogoShadow)"/>
                <circle cx="36" cy="13" r="5.5" fill="#4F46E5" filter="url(#loadingLogoShadow)"/>
              </svg>
            </div>
          </div>

          {/* Nama Brand */}
          <div className="flex flex-col items-center -mt-4">
            <div className="flex items-baseline leading-none">
              <span className="font-extrabold font-display text-2xl tracking-tight text-slate-900">gen</span>
              <span className="font-black font-display text-2xl tracking-tight text-relawan-primary">bridge</span>
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5">
              Connecting Generations
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="mx-auto h-1 w-28 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-relawan-primary animate-progress" />
          </div>

          {/* Kutipan */}
          <p className="text-sm text-slate-500 font-medium italic max-w-sm leading-relaxed">
            {loadingQuote}
          </p>
        </div>
      </div>
    );
  }

  // RENDER JIKA SEDANG DALAM PANGGULAN SIMULASI (VIDEO CALL SCREEN)
  if (inCall) {
    return (
      <CallSession
        role={callSessionData.role}
        activeUser={callSessionData.role === "elderly" ? callSessionData.elderName : callSessionData.volunteerName}
        partnerName={callSessionData.role === "elderly" ? callSessionData.volunteerName : callSessionData.elderName}
        onEndCall={handleEndCall}
        roomId={callSessionData.roomId}
      />
    );
  }

  // Helper render tombol kembali ke Home saat berada di dashboard
  function renderFloatingHomeButton() {
    return (
      <button
        onClick={() => {
          setActiveView("landing");
          setInCall(false);
          if (typeof window !== "undefined") {
            window.history.pushState({}, "", "/");
          }
        }}
        className="fixed bottom-6 left-6 z-45 group bg-white/80 backdrop-blur-xl hover:bg-white border border-slate-200/60 text-slate-700 hover:text-relawan-primary font-bold text-xs py-3.5 px-5 rounded-full shadow-lg hover:shadow-xl flex items-center gap-2 transition-all duration-300 cursor-pointer hover:scale-105"
        title={t("back_to_home")}
      >
        <ArrowLeft className="w-4 h-4 text-relawan-primary transition-transform duration-300 group-hover:-translate-x-1" />
        <span>{t("back_to_home")}</span>
      </button>
    );
  }

  // RENDER DASHBOARD LANSIA
  if (activeView === "elderly") {
    return (
      <div className="relative">
        <ElderlyDashboard onStartCallSession={(volName, eldName) => handleStartCall("elderly", volName, eldName)} />
        {renderFloatingHomeButton()}
      </div>
    );
  }

  // RENDER DASHBOARD RELAWAN / PEMUDA
  if (activeView === "volunteer") {
    return (
      <div className="relative">
        <VolunteerDashboard onStartCallSession={(volName, eldName) => handleStartCall("volunteer", volName, eldName)} />
        {renderFloatingHomeButton()}
      </div>
    );
  }

  // RENDER UTAMA: LANDING PAGE
  const activePantiList = getPantiList();
  const currentPanti = activePantiList[selectedPantiIndex] || activePantiList[0] || null;
  const mapSearchQuery = currentPanti 
    ? `${currentPanti.name} ${currentPanti.address}`
    : (userLocation && userLocation.startsWith("Lokasi Saya") && gpsCoords
        ? `${gpsCoords.lat},${gpsCoords.lon}`
        : (userLocation || "Indonesia"));

  return (
    <div className="min-h-screen bg-slate-50/70 flex flex-col font-sans selection:bg-relawan-primary selection:text-white relative">
      <title>
        {activeView === "elderly"
          ? `${t("role_elder_title")} - GenBridge`
          : activeView === "volunteer"
          ? `${t("role_volunteer_title")} - GenBridge`
          : "GenBridge - Hubungkan Kesepian Lansia & Stres Pemuda"}
      </title>
      <Navbar />

      <section className="relative overflow-hidden py-32 md:py-40 px-6 md:px-12 border-b border-slate-200/60 z-10 flex items-center justify-center min-h-[90vh]">
        <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden">
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover scale-105 animate-pulse-soft">
            <source src="/video_preview_h264.mp4" type="video/mp4" />
            <source src="/gettyimages-1999314875-640_adpp.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/70 to-slate-950/80 backdrop-blur-[1px]" />
        </div>

        <div className="absolute top-10 left-10 w-32 h-32 organic-blob bg-relawan-primary/10 blur-[40px] animate-morph pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-40 h-40 organic-blob bg-lansia-primary/10 blur-[50px] animate-float-gentle pointer-events-none" />

        <div className="max-w-5xl mx-auto w-full text-center space-y-10 z-10 relative">
          <div className="space-y-5 animate-fade-in-up">
            <span className="bg-white/10 border border-white/20 text-slate-200 text-xs font-bold px-5 py-2.5 rounded-full uppercase tracking-wider inline-flex items-center gap-2.5 shadow-lg backdrop-blur-xl animate-fade-in-scale">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/50" />
              <span>{t("hero_badge")}</span>
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-[4rem] font-black font-display text-white tracking-tight leading-[1.08] max-w-4xl mx-auto drop-shadow-2xl">
              {t("hero_title")}
            </h1>
            <p className="text-slate-200/90 text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto font-medium opacity-0 animate-fade-in-up stagger-2">
              {t("hero_desc")}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 pt-6 opacity-0 animate-fade-in-up stagger-3">
            <button
              type="button"
              onClick={() => setActiveView("volunteer")}
              className="group relative bg-gradient-to-r from-relawan-primary to-indigo-500 hover:from-relawan-primary-hover hover:to-indigo-600 text-white font-extrabold text-sm py-4.5 px-9 rounded-2xl shadow-xl shadow-relawan-primary/25 transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl hover:shadow-relawan-primary/30 active:scale-[0.97] cursor-pointer"
            >
              <span className="relative z-10">{t("hero_cta_volunteer")}</span>
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            <button
              type="button"
              onClick={() => setActiveView("elderly")}
              className="group relative bg-gradient-to-r from-lansia-primary to-orange-500 hover:from-lansia-primary-hover hover:to-orange-600 text-white font-extrabold text-sm py-4.5 px-9 rounded-2xl shadow-xl shadow-lansia-primary/25 transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl hover:shadow-lansia-primary/30 active:scale-[0.97] cursor-pointer"
            >
              <span className="relative z-10">{t("hero_cta_elderly")}</span>
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-4 bg-slate-950/60 border border-white/10 backdrop-blur-xl shadow-2xl rounded-[2rem] p-7 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-16 text-left">
            <div className="flex items-center gap-4 px-4 py-3 sm:py-0 rounded-2xl transition-all duration-300 hover:bg-white/5">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20 flex items-center justify-center text-orange-400 flex-shrink-0 transition-transform duration-300 hover:scale-110 hover:rotate-[-3deg]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-black text-white leading-none">1,400+</p>
                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-1.5">{t("stats_minutes")}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 px-4 py-3 sm:py-0 rounded-2xl transition-all duration-300 hover:bg-white/5 sm:border-l sm:border-white/10 sm:pl-6">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-rose-500/20 to-rose-500/5 border border-rose-500/20 flex items-center justify-center text-rose-400 flex-shrink-0 transition-transform duration-300 hover:scale-110 hover:rotate-[-3deg]">
                <Heart className="w-6 h-6 fill-rose-500/10" />
              </div>
              <div>
                <p className="text-2xl font-black text-white leading-none">98%</p>
                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-1.5">{t("stats_happiness")}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 px-4 py-3 sm:py-0 rounded-2xl transition-all duration-300 hover:bg-white/5 sm:border-l sm:border-white/10 sm:pl-6">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0 transition-transform duration-300 hover:scale-110 hover:rotate-[-3deg]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400 leading-none">100%</p>
                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-1.5">{t("stats_verified")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-12 border-b border-slate-200/30 relative z-10 bg-gradient-to-b from-slate-50/40 to-white/60">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="text-left space-y-2">
              <span className="bg-relawan-primary/10 border border-relawan-primary/20 text-relawan-primary text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block">
                {lang === "ID" ? "Peta Lokasi Aktif" : "Active Location Map"}
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl text-slate-950">
                {lang === "ID" ? "Temukan Panti Jompo & Lansia Terdekat" : "Find Nearest Nursing Homes & Seniors"}
              </h2>
              <p className="text-slate-500 text-sm font-semibold max-w-xl">
                {lang === "ID"
                  ? "Aktifkan GPS Anda untuk mencari panti jompo mitra GenBridge terdekat yang memiliki lansia aktif dan siap mengobrol."
                  : "Enable your GPS to find nearby GenBridge partner nursing homes with active seniors ready to chat."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={isDetectingLocation}
                className="bg-relawan-primary hover:bg-relawan-primary-hover text-white font-bold text-xs py-3.5 px-5 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-70"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {isDetectingLocation
                    ? (lang === "ID" ? "Mendeteksi..." : "Detecting...")
                    : (lang === "ID" ? "Gunakan Lokasi Saya" : "Use My Location")}
                </span>
              </button>

              <select
                value={INDONESIAN_PROVINCES.includes(userLocation) ? userLocation : ""}
                onChange={(e) => {
                  setUserLocation(e.target.value || null);
                  setGpsCoords(null);
                }}
                className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-relawan-primary text-slate-700 shadow-sm max-w-xs"
              >
                <option value="">{lang === "ID" ? "-- Pilih Provinsi --" : "-- Select Province --"}</option>
                {INDONESIAN_PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>{prov}</option>
                ))}
              </select>
            </div>
          </div>

          {userLocation ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-fade-in">
              <div className="lg:col-span-5 space-y-4 max-h-[460px] overflow-y-auto pr-2">
                {activePantiList?.map((panti, idx) => {
                  const isSelected = selectedPantiIndex === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedPantiIndex(idx)}
                      className={`cursor-pointer transition-all flex gap-4 items-start p-5 rounded-2xl border-2 ${
                        isSelected
                          ? "bg-indigo-50/50 border-relawan-primary shadow-md"
                          : "bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-sm"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                        isSelected ? "bg-relawan-primary/10 border-relawan-primary text-relawan-primary" : "bg-orange-50 border-orange-100 text-orange-600"
                      }`}>
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex justify-between gap-2">
                          <h4 className="font-medium text-sm text-slate-900 leading-snug">{panti.name}</h4>
                          <span className="shrink-0 text-xs text-slate-500">{panti.distance}</span>
                        </div>
                        <p className="text-xs text-slate-500">{panti.address}</p>
                        <div className="flex gap-4 pt-2 border-t border-slate-100 text-xs text-slate-600">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-emerald-600" />
                            {panti.activeElders} {lang === "ID" ? "lansia online" : "seniors online"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Tablet className="w-3.5 h-3.5" />
                            {panti.tablets} {lang === "ID" ? "tablet" : "tablets"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-[2rem] p-4 flex flex-col justify-between overflow-hidden relative shadow-md min-h-[400px]">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Map className="w-4 h-4" />
                    {lang === "ID" ? "Peta lokasi" : "Location map"}
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {lang === "ID" ? "Terhubung" : "Connected"}
                  </span>
                </div>

                <div className="relative mt-3 min-h-[280px] flex-1 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  <iframe
                    title="Peta Google Maps"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(mapSearchQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>

                <p className="mt-3 flex items-start gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span className="truncate">
                    {currentPanti ? currentPanti.address : userLocation || "Indonesia"}
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 p-12 rounded-[2.5rem] text-center space-y-4 shadow-sm flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-relawan-primary" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">
                {lang === "ID" ? "Belum Ada Lokasi Terpilih" : "No Location Selected"}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-semibold">
                {lang === "ID"
                  ? "Gunakan tombol lokasi atau pilih provinsi di atas."
                  : "Use the location button or select a province above."}
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="cara-kerja" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto w-full relative">
        <div className="absolute top-20 left-0 w-64 h-64 organic-blob bg-lansia-primary/4 blur-[80px] pointer-events-none animate-float-gentle" />
        <div className="absolute bottom-20 right-0 w-64 h-64 organic-blob bg-relawan-primary/4 blur-[80px] pointer-events-none animate-morph" />
        <div className="text-center max-w-2xl mx-auto mb-16 relative">
          <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-slate-950 leading-tight">{t("roles_title")}</h2>
          <p className="text-slate-500 text-sm md:text-base mt-4 font-semibold">{t("roles_subtitle")}</p>
          <div className="w-16 h-1 bg-gradient-to-r from-lansia-primary to-relawan-primary mx-auto mt-6 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-amber-50/40 via-white to-orange-50/30 hover:from-amber-50/70 hover:via-white hover:to-orange-50/50 rounded-[2.5rem] border-2 border-orange-200/40 hover:border-lansia-primary/60 p-8 md:p-10 shadow-lg hover:shadow-2xl hover:shadow-lansia-primary/10 transition-all duration-500 flex flex-col justify-between group hover:-translate-y-2">
            <div className="absolute top-6 right-6 w-20 h-20 organic-blob bg-lansia-primary/5 blur-[20px] pointer-events-none group-hover:bg-lansia-primary/10 transition-all duration-500" />
            <div>
              <div className="w-16 h-16 rounded-2xl bg-grad-lansia flex items-center justify-center text-white text-3xl shadow-lg shadow-lansia-primary/20 group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-500 mb-6">👵</div>
              <h3 className="text-2xl md:text-3xl font-black font-display text-orange-950">{t("role_elder_title")}</h3>
              <p className="text-slate-700 font-semibold text-base mt-4 leading-relaxed">{t("role_elder_desc")}</p>
              <ul className="mt-6 space-y-3 text-slate-600 text-sm font-medium">
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-lg bg-lansia-primary/10 flex items-center justify-center text-lansia-primary font-bold text-xs">✓</span>{t("role_elder_f1")}</li>
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-lg bg-lansia-primary/10 flex items-center justify-center text-lansia-primary font-bold text-xs">✓</span>{t("role_elder_f2")}</li>
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-lg bg-lansia-primary/10 flex items-center justify-center text-lansia-primary font-bold text-xs">✓</span>{t("role_elder_f3")}</li>
              </ul>
            </div>
            <button type="button" onClick={() => setActiveView("elderly")} className="mt-8 w-full btn-lansia font-black text-lg py-4.5 rounded-2xl cursor-pointer group-hover:shadow-xl group-hover:shadow-lansia-primary/20 transition-all duration-300">
              {t("role_elder_cta")} →
            </button>
          </div>
          <div className="relative bg-gradient-to-br from-slate-50/60 via-white to-indigo-50/30 hover:from-indigo-50/40 hover:via-white hover:to-purple-50/30 rounded-[2.5rem] border-2 border-slate-200/60 hover:border-relawan-primary/50 p-8 md:p-10 shadow-lg hover:shadow-2xl hover:shadow-relawan-primary/10 transition-all duration-500 flex flex-col justify-between group hover:-translate-y-2">
            <div className="absolute top-6 right-6 w-20 h-20 organic-blob bg-relawan-primary/5 blur-[20px] pointer-events-none group-hover:bg-relawan-primary/10 transition-all duration-500" />
            <div>
              <div className="w-16 h-16 rounded-2xl bg-grad-relawan flex items-center justify-center text-white text-3xl shadow-lg shadow-relawan-primary/20 group-hover:scale-110 group-hover:rotate-[5deg] transition-all duration-500 mb-6">🚀</div>
              <h3 className="text-2xl md:text-3xl font-black font-display text-slate-900">{t("role_volunteer_title")}</h3>
              <p className="text-slate-700 font-semibold text-base mt-4 leading-relaxed">{t("role_volunteer_desc")}</p>
              <ul className="mt-6 space-y-3 text-slate-600 text-sm font-medium">
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-lg bg-relawan-primary/10 flex items-center justify-center text-relawan-primary font-bold text-xs">✓</span>{t("role_volunteer_f1")}</li>
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-lg bg-relawan-primary/10 flex items-center justify-center text-relawan-primary font-bold text-xs">✓</span>{t("role_volunteer_f2")}</li>
                <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-lg bg-relawan-primary/10 flex items-center justify-center text-relawan-primary font-bold text-xs">✓</span>{t("role_volunteer_f3")}</li>
              </ul>
            </div>
            <button type="button" onClick={() => setActiveView("volunteer")} className="mt-8 w-full btn-primary font-black text-lg py-4.5 rounded-2xl cursor-pointer group-hover:shadow-xl group-hover:shadow-relawan-primary/20 transition-all duration-300">
              {t("role_volunteer_cta")} →
            </button>
          </div>
        </div>
      </section>

      <div className="section-divider" />
      <section className="bg-gradient-to-r from-white via-slate-50/80 to-white py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <div className="flex gap-4 p-5 rounded-2xl hover:bg-relawan-primary/3 transition-all duration-300 group">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-relawan-primary/15 to-relawan-primary/5 border border-relawan-primary/15 flex items-center justify-center text-relawan-primary flex-shrink-0 group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-500">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-base">{t("trust_ktp_title")}</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{t("trust_ktp_desc")}</p>
            </div>
          </div>
          <div className="flex gap-4 p-5 rounded-2xl hover:bg-amber-50/50 transition-all duration-300 group">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-700 flex-shrink-0 group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-500">
              <Smile className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-base">{t("trust_mood_title")}</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{t("trust_mood_desc")}</p>
            </div>
          </div>
          <div className="flex gap-4 p-5 rounded-2xl hover:bg-emerald-50/50 transition-all duration-300 group">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 flex-shrink-0 group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-500">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-base">{t("trust_csr_title")}</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{t("trust_csr_desc")}</p>
            </div>
          </div>
        </div>
      </section>
      <div className="section-divider" />

      <section className="py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-white/70 via-slate-50/50 to-white/70 border-b border-slate-200/30 relative overflow-hidden">
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-[600px] h-[300px] organic-blob bg-purple-500/5 blur-[120px] -z-10 animate-morph" />
        <div className="absolute bottom-0 left-[10%] w-[200px] h-[200px] organic-blob bg-relawan-primary/4 blur-[80px] -z-10 animate-float-gentle" />
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="bg-purple-100/80 border border-purple-200/60 text-purple-700 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-wider inline-block shadow-sm">
              {lang === "ID" ? "Krisis Global Real-Time" : "Real-Time Global Crisis"}
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl lg:text-[2.75rem] text-slate-900 leading-tight">
              {lang === "ID" ? "Fakta Internasional: Kesehatan Mental & Kesepian" : "International Facts: Mental Health & Loneliness"}
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-semibold max-w-lg mx-auto leading-relaxed">
              {lang === "ID"
                ? "Isolasi sosial lansia dan beban mental generasi muda merupakan krisis global tersembunyi yang saling membutuhkan penyembuhan."
                : "Elderly social isolation and youth mental burden are hidden global crises that mutually require healing."}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { pct: "25", color: "text-lansia-primary", title: lang === "ID" ? "Kesepian Akut Lansia" : "Elderly Acute Loneliness", desc: lang === "ID" ? "Laporan WHO: 1 dari 4 orang tua secara global hidup terisolasi secara sosial." : "WHO reports: 1 in 4 seniors globally live socially isolated.", src: "WHO" },
              { pct: "72", color: "text-indigo-600", title: lang === "ID" ? "Stres & Burnout Pemuda" : "Youth Stress & Burnout", desc: lang === "ID" ? "72% mahasiswa melaporkan kecemasan tinggi dan kelelahan mental konstan." : "72% of students report high anxiety and constant burnout.", src: "Harvard Health & CDC" },
              { pct: "100", color: "text-emerald-600", title: lang === "ID" ? "Kekuatan Mentorship Dua Arah" : "Two-Way Mentorship Impact", desc: lang === "ID" ? "Interaksi lintas generasi menurunkan depresi lansia dan memperkuat ketahanan emosional pemuda." : "Intergenerational interaction reduces senior depression and builds youth resilience.", src: "Journal of Social Medicine", check: true },
            ].map((c, idx) => (
              <div key={c.title} className={`bg-white/90 backdrop-blur-sm border border-slate-200/60 rounded-[2rem] p-8 md:p-9 hover:shadow-xl hover:shadow-purple-500/5 hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center space-y-6 group stagger-${idx + 1}`}>
                <div className="relative w-24 h-24 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  {!c.check ? (
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-slate-100" strokeWidth="2.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className={c.color} strokeDasharray={`${c.pct}, 100`} strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{ transition: 'stroke-dasharray 1s ease' }} />
                    </svg>
                  ) : null}
                  <div className={`absolute font-black text-2xl text-slate-800 ${c.check ? c.color : ""}`}>{c.check ? "✓" : `${c.pct}%`}</div>
                </div>
                <div className="space-y-2.5">
                  <h4 className="font-extrabold text-slate-900 text-base">{c.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{c.desc}</p>
                </div>
                <span className="text-[10px] text-slate-400 font-extrabold tracking-wide uppercase bg-slate-50 px-3 py-1 rounded-full">Sumber: {c.src}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="saran" className="py-24 md:py-28 px-6 md:px-12 bg-gradient-to-b from-slate-100/80 to-slate-50/60 border-b border-slate-200/30 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 organic-blob bg-relawan-primary/4 blur-[60px] pointer-events-none animate-float-gentle" />
        <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm rounded-[2.5rem] border border-slate-200/60 p-8 md:p-12 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-shadow duration-500">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="bg-relawan-primary/10 border border-relawan-primary/20 text-relawan-primary text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider">{t("saran_badge")}</span>
            <h2 className="font-display font-black text-2xl md:text-3xl text-slate-900 mt-4">{t("saran_title")}</h2>
            <p className="text-slate-500 text-xs mt-2">{t("saran_desc")}</p>
          </div>
          {suggestionSubmitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-600">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{t("saran_success")}</h3>
              <p className="text-slate-600 text-xs max-w-xs mx-auto">{t("saran_success_desc")}</p>
            </div>
          ) : (
            <form onSubmit={handleSendSuggestion} className="space-y-4 text-xs font-semibold text-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5" htmlFor="sug-name">{t("saran_label_name")}</label>
                  <input
                     type="text"
                     id="sug-name"
                     value={suggestionName}
                     onChange={(e) => setSuggestionName(e.target.value)}
                     placeholder={t("saran_placeholder_name")}
                     className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-1.5" htmlFor="sug-email">{t("saran_label_email")}</label>
                  <input
                     type="email"
                     id="sug-email"
                     value={suggestionEmail}
                     onChange={(e) => setSuggestionEmail(e.target.value)}
                     placeholder={t("saran_placeholder_email")}
                     className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block mb-1.5" htmlFor="sug-text">{t("saran_label_text")}</label>
                <textarea
                  id="sug-text"
                  value={suggestionText}
                  onChange={(e) => setSuggestionText(e.target.value)}
                  placeholder={t("saran_placeholder_text")}
                  rows="4"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary font-medium"
                  required
                />
              </div>
              <button type="submit" className="w-full bg-relawan-primary hover:bg-relawan-primary-hover text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md shadow-relawan-primary/10 flex items-center justify-center gap-2 cursor-pointer text-sm">
                <Send className="w-4 h-4" />
                <span>{t("saran_btn")}</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <section id="isu" className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-24 md:py-32 px-6 md:px-12 text-center border-b border-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-60 h-60 organic-blob bg-relawan-primary/5 blur-[80px] animate-float-1" />
          <div className="absolute bottom-[10%] right-[15%] w-48 h-48 organic-blob bg-lansia-primary/5 blur-[60px] animate-float-2" />
        </div>
        <div className="max-w-4xl mx-auto relative">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto mb-6 animate-pulse-soft">
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-display">{t("mission_title")}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-lansia-primary via-purple-500 to-relawan-primary mx-auto mt-6 rounded-full" />
          <p className="text-slate-300/90 mt-8 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">{t("mission_desc")}</p>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-relawan-primary to-indigo-400 font-black mt-8 text-lg md:text-xl italic">{t("mission_quote")}</p>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-500 text-center py-10 text-sm font-semibold border-t border-slate-800/50 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-relawan-primary/30 to-transparent" />
        {t("footer_text")}
      </footer>

      {showDemoPanel && (
        <div className="fixed bottom-6 right-6 z-40 bg-slate-950/90 backdrop-blur-xl border border-slate-700/50 rounded-[1.75rem] p-5 shadow-2xl shadow-black/20 max-w-sm text-white animate-fade-in-scale">
          <div className="flex items-center justify-between gap-6 border-b border-slate-800/60 pb-3 mb-3">
            <span className="font-extrabold text-xs text-relawan-primary flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 animate-wiggle" />
              {t("simulation_panel")}
            </span>
            <button type="button" onClick={() => setShowDemoPanel(false)} className="text-[10px] bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg cursor-pointer font-bold transition-all duration-200">Tutup</button>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed mb-4">{t("simulation_desc")}</p>
          <div className="flex flex-col gap-2.5">
            <button type="button" onClick={() => { setActiveView("elderly"); setInCall(false); }} className="w-full text-xs text-left font-bold bg-lansia-primary/15 text-lansia-primary border border-lansia-primary/25 hover:bg-lansia-primary/25 hover:border-lansia-primary/40 py-3 px-4 rounded-xl flex items-center justify-between cursor-pointer transition-all duration-300 hover:translate-x-1">
              <span>{t("sim_mode_elder")}</span><span className="text-lg">👵</span>
            </button>
            <button type="button" onClick={() => { setActiveView("volunteer"); setInCall(false); }} className="w-full text-xs text-left font-bold bg-relawan-primary/15 text-relawan-primary border border-relawan-primary/25 hover:bg-relawan-primary/25 hover:border-relawan-primary/40 py-3 px-4 rounded-xl flex items-center justify-between cursor-pointer transition-all duration-300 hover:translate-x-1">
              <span>{t("sim_mode_volunteer")}</span><span className="text-lg">🚀</span>
            </button>
            <button type="button" onClick={handleResetDemo} className="w-full text-xs text-left font-bold bg-lansia-red/15 text-lansia-red border border-lansia-red/25 hover:bg-lansia-red/25 hover:border-lansia-red/40 py-3 px-4 rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-300">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t("sim_reset")}</span>
            </button>
          </div>
        </div>
      )}
      {!showDemoPanel && (
        <button type="button" onClick={() => setShowDemoPanel(true)} className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-relawan-primary to-indigo-500 hover:from-relawan-primary-hover hover:to-indigo-600 text-white font-bold text-xs py-3.5 px-6 rounded-full shadow-xl shadow-relawan-primary/25 hover:shadow-2xl hover:shadow-relawan-primary/35 hover:scale-105 flex items-center gap-2 border border-white/10 cursor-pointer transition-all duration-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Panel Kontrol Simulasi</span>
        </button>
      )}
    </div>
  );

}
