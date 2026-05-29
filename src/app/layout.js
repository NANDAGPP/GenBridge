import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "GenBridge - Hubungkan Kesepian Lansia & Stres Pemuda",
  description:
    "Platform mentorship dan pertukaran cerita dua arah yang menjahit kembali hubungan antar-generasi.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${outfit.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-slate-50/70 text-slate-900 bg-mesh-gradient relative overflow-x-hidden">
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] organic-blob bg-lansia-primary/5 blur-[130px] animate-float-1" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] organic-blob bg-relawan-primary/6 blur-[130px] animate-float-2" />
          <div className="absolute top-[30%] right-[15%] w-[40vw] h-[40vw] organic-blob bg-relawan-accent/5 blur-[130px] animate-float-3" />
          <div className="absolute top-[60%] left-[20%] w-[30vw] h-[30vw] organic-blob bg-purple-500/3 blur-[100px] animate-morph" />
        </div>
        {children}
      </body>
    </html>
  );
}
