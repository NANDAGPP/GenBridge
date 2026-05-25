"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Heart, RefreshCw, ArrowLeft, HeartHandshake, 
  Smile, MessageSquare, Send, CheckCircle2, ShieldCheck,
  MapPin, Building2, Map, Users, Tablet, UserRound, HandHeart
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
    role: ""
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
    setCallSessionData({ role, volunteerName, elderName });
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
        <div className="max-w-sm px-8 text-center space-y-6">
          <div className="mx-auto h-1 w-24 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-relawan-primary animate-progress" />
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{loadingQuote}</p>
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
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:border-slate-300 hover:text-relawan-primary transition-colors"
        title={t("back_to_home")}
      >
        <ArrowLeft className="w-4 h-4 text-relawan-primary transition-transform group-hover:-translate-x-0.5" />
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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <section className="relative border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <video autoPlay loop muted playsInline className="h-full w-full object-cover">
            <source src="/video_preview_h264.mp4" type="video/mp4" />
            <source src="/gettyimages-1999314875-640_adpp.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-slate-900/75" />
        </div>

        <div className="mx-auto max-w-4xl px-6 py-24 md:py-32 md:px-10 text-center">
          <span className="section-eyebrow border-white/20 bg-white/10 text-slate-100">
            {t("hero_badge")}
          </span>

          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl md:leading-tight">
            {t("hero_title")}
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300">
            {t("hero_desc")}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setActiveView("volunteer")} className="btn btn-primary">
              {t("hero_cta_volunteer")}
            </button>
            <button type="button" onClick={() => setActiveView("elderly")} className="btn btn-lansia">
              {t("hero_cta_elderly")}
            </button>
          </div>

          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:grid-cols-3">
            {[
              { icon: MessageSquare, value: "1,400+", label: t("stats_minutes") },
              { icon: Heart, value: "98%", label: t("stats_happiness") },
              { icon: ShieldCheck, value: "100%", label: t("stats_verified") },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-6 py-5 text-center sm:py-6">
                <stat.icon className="mb-1 h-5 w-5 text-slate-400" aria-hidden />
                <dt className="text-2xl font-semibold text-white tabular-nums">{stat.value}</dt>
                <dd className="text-xs text-slate-400">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-3">
              <span className="section-eyebrow">
                {lang === "ID" ? "Peta lokasi" : "Location map"}
              </span>
              <h2 className="font-display text-2xl font-semibold text-slate-900 md:text-3xl">
                {lang === "ID" ? "Temukan Panti Jompo & Lansia Terdekat" : "Find Nearest Nursing Homes & Seniors"}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {lang === "ID"
                  ? "Aktifkan GPS atau pilih provinsi untuk menemukan panti mitra GenBridge dengan lansia yang siap mengobrol."
                  : "Enable GPS or select a province to find GenBridge partner homes with seniors ready to chat."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={isDetectingLocation}
                className="btn btn-primary text-sm disabled:opacity-60 disabled:cursor-not-allowed"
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
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30 max-w-xs"
              >
                <option value="">{lang === "ID" ? "-- Pilih Provinsi --" : "-- Select Province --"}</option>
                {INDONESIAN_PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>{prov}</option>
                ))}
              </select>
            </div>
          </div>

          {userLocation ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 animate-fade-in">
              <div className="lg:col-span-5 space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {activePantiList?.map((panti, idx) => {
                  const isSelected = selectedPantiIndex === idx;
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setSelectedPantiIndex(idx)}
                      className={`ui-card ui-card-interactive w-full flex gap-4 items-start p-4 text-left ${
                        isSelected ? "is-selected" : ""
                      }`}
                    >
                      <div className={`icon-box ${isSelected ? "" : "icon-box-warm"}`}>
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
                    </button>
                  );
                })}
              </div>

              <div className="ui-card lg:col-span-7 flex flex-col p-4 min-h-[380px]">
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
            <div className="ui-card mx-auto max-w-md p-10 text-center">
              <div className="icon-box mx-auto mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-slate-900">
                {lang === "ID" ? "Belum ada lokasi terpilih" : "No location selected"}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {lang === "ID"
                  ? "Gunakan tombol lokasi atau pilih provinsi di atas."
                  : "Use the location button or select a province above."}
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="cara-kerja" className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="mb-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-slate-900 md:text-3xl">
              {t("roles_title")}
            </h2>
            <p className="mt-3 text-sm text-slate-600">{t("roles_subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="ui-card flex flex-col justify-between border-l-4 border-l-lansia-primary p-8">
              <div>
                <div className="icon-box-warm icon-box mb-5">
                  <UserRound className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  {t("role_elder_title")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{t("role_elder_desc")}</p>
                <ul className="mt-6 space-y-2 text-sm text-slate-600">
                  {[t("role_elder_f1"), t("role_elder_f2"), t("role_elder_f3")].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-lansia-primary mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <button type="button" onClick={() => setActiveView("elderly")} className="btn btn-lansia mt-8 w-full">
                {t("role_elder_cta")}
              </button>
            </article>

            <article className="ui-card flex flex-col justify-between border-l-4 border-l-relawan-primary p-8">
              <div>
                <div className="icon-box mb-5">
                  <HandHeart className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  {t("role_volunteer_title")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{t("role_volunteer_desc")}</p>
                <ul className="mt-6 space-y-2 text-sm text-slate-600">
                  {[t("role_volunteer_f1"), t("role_volunteer_f2"), t("role_volunteer_f3")].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-relawan-primary mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <button type="button" onClick={() => setActiveView("volunteer")} className="btn btn-primary mt-8 w-full">
                {t("role_volunteer_cta")}
              </button>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-3 md:px-10">
          {[
            { icon: ShieldCheck, title: t("trust_ktp_title"), desc: t("trust_ktp_desc") },
            { icon: Smile, title: t("trust_mood_title"), desc: t("trust_mood_desc") },
            { icon: HeartHandshake, title: t("trust_csr_title"), desc: t("trust_csr_desc") },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="icon-box">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-medium text-slate-900">{item.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-6 md:px-10">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="section-eyebrow">
              {lang === "ID" ? "Data & dampak" : "Data & impact"}
            </span>
            <h2 className="font-display text-2xl font-semibold text-slate-900 md:text-3xl">
              {lang === "ID" ? "Fakta: Kesehatan Mental & Kesepian" : "Facts: Mental Health & Loneliness"}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {lang === "ID"
                ? "Isolasi sosial lansia dan beban mental generasi muda saling berkaitan — interaksi lintas generasi membantu keduanya."
                : "Elderly isolation and youth mental burden are linked — intergenerational connection helps both."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                value: "25%",
                color: "text-lansia-primary",
                title: lang === "ID" ? "Kesepian akut lansia" : "Elderly acute loneliness",
                desc:
                  lang === "ID"
                    ? "WHO: 1 dari 4 orang tua global hidup terisolasi sosial, meningkatkan risiko demensia."
                    : "WHO: 1 in 4 seniors globally live socially isolated, raising dementia risk.",
                source: "WHO",
              },
              {
                value: "72%",
                color: "text-relawan-primary",
                title: lang === "ID" ? "Stres & burnout pemuda" : "Youth stress & burnout",
                desc:
                  lang === "ID"
                    ? "Mayoritas mahasiswa melaporkan kecemasan tinggi akibat tekanan akademis dan isolasi emosional."
                    : "Most students report high anxiety from academic pressure and emotional isolation.",
                source: "Harvard Health & CDC",
              },
              {
                value: "32%",
                color: "text-relawan-accent",
                title: lang === "ID" ? "Dampak mentorship dua arah" : "Two-way mentorship impact",
                desc:
                  lang === "ID"
                    ? "Interaksi lintas generasi menurunkan depresi lansia dan memperkuat ketahanan emosional pemuda."
                    : "Intergenerational contact lowers senior depression and builds youth resilience.",
                source: "Journal of Social Medicine",
              },
            ].map((card) => (
              <article key={card.title} className="ui-card p-6 text-center">
                <p className={`text-4xl font-semibold tabular-nums ${card.color}`}>{card.value}</p>
                <h4 className="mt-4 font-medium text-slate-900">{card.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                <p className="mt-4 text-xs text-slate-400">Sumber: {card.source}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="saran" className="border-b border-slate-200 bg-slate-50 py-16 md:py-20">
        <div className="ui-card mx-auto max-w-2xl p-8 md:p-10">
          <div className="mb-8 text-center">
            <span className="section-eyebrow">{t("saran_badge")}</span>
            <h2 className="mt-4 font-display text-2xl font-semibold text-slate-900">
              {t("saran_title")}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t("saran_desc")}</p>
          </div>

          {suggestionSubmitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="text-lg font-medium text-slate-900">{t("saran_success")}</h3>
              <p className="text-sm text-slate-600 max-w-xs mx-auto">{t("saran_success_desc")}</p>
            </div>
          ) : (
            <form onSubmit={handleSendSuggestion} className="space-y-4 text-sm text-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5" htmlFor="sug-name">{t("saran_label_name")}</label>
                  <input
                     type="text"
                     id="sug-name"
                     value={suggestionName}
                     onChange={(e) => setSuggestionName(e.target.value)}
                     placeholder={t("saran_placeholder_name")}
                     className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30"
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
                     className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30"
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
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-relawan-primary/30"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-full">
                <Send className="w-4 h-4" />
                <span>{t("saran_btn")}</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <section id="isu" className="bg-slate-900 py-16 md:py-20 px-6 text-center text-white md:px-10">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">{t("mission_title")}</h2>
          <p className="mt-6 text-base leading-relaxed text-slate-300">{t("mission_desc")}</p>
          <blockquote className="mt-8 border-l-2 border-lansia-primary pl-4 text-left text-slate-200 italic md:text-center md:border-l-0 md:pl-0">
            {t("mission_quote")}
          </blockquote>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-900 py-8 text-center text-sm text-slate-500">
        {t("footer_text")}
      </footer>

      {showDemoPanel && (
        <aside className="fixed bottom-6 right-6 z-40 w-72 rounded-lg border border-slate-200 bg-white p-4 shadow-lg">
          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-medium text-slate-700">{t("simulation_panel")}</span>
            <button
              type="button"
              onClick={() => setShowDemoPanel(false)}
              className="text-xs text-slate-500 hover:text-slate-800"
            >
              Tutup
            </button>
          </div>
          <p className="mb-3 text-xs leading-relaxed text-slate-500">{t("simulation_desc")}</p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => { setActiveView("elderly"); setInCall(false); }}
              className="rounded-md border border-slate-200 px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              {t("sim_mode_elder")}
            </button>
            <button
              type="button"
              onClick={() => { setActiveView("volunteer"); setInCall(false); }}
              className="rounded-md border border-slate-200 px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              {t("sim_mode_volunteer")}
            </button>
            <button
              type="button"
              onClick={handleResetDemo}
              className="flex items-center gap-2 rounded-md border border-red-200 px-3 py-2 text-left text-xs font-medium text-red-800 hover:bg-red-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t("sim_reset")}
            </button>
          </div>
        </aside>
      )}

      {!showDemoPanel && (
        <button
          type="button"
          onClick={() => setShowDemoPanel(true)}
          className="fixed bottom-6 right-6 z-40 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-700 shadow-md hover:border-slate-300"
        >
          {t("simulation_panel")}
        </button>
      )}
    </div>
  );

}
