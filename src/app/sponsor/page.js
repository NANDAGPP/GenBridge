"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import PageHero from "../../components/PageHero";
import PageFooter from "../../components/PageFooter";
import { useLanguage } from "../../utils/useLanguage";
import { Award, Gift, Calendar, ShieldCheck, HeartHandshake, CheckCircle2, ChevronRight } from "lucide-react";

// Sponsor Packages
const PACKAGES = [
  {
    id: "bronze",
    title: "Paket Bronze (Peduli)",
    price: "Rp 2.500.000",
    benefits: [
      "1 Unit Tablet Android 10-inci Baru",
      "6 Bulan Paket Kuota Internet Unlimited",
      "Instalasi Aplikasi Launcher GenBridge",
      "Laporan Kunjungan Awal Pendamping Panti"
    ],
    colorClass: "border-amber-400/60 bg-amber-50/10 text-amber-950 hover:border-amber-500",
    badgeColor: "bg-amber-100/70 border-amber-200 text-amber-900"
  },
  {
    id: "silver",
    title: "Paket Silver (Penyambung)",
    price: "Rp 5.000.000",
    benefits: [
      "2 Unit Tablet Android 10-inci Baru",
      "12 Bulan Paket Kuota Internet Unlimited",
      "Pendampingan & Pelatihan Staf Panti",
      "Laporan Log Panggilan Bulanan",
      "Logo Sponsor di Papan Beranda Panti"
    ],
    colorClass: "border-slate-300 bg-slate-50/30 text-slate-900 hover:border-slate-400",
    badgeColor: "bg-slate-100/70 border-slate-200 text-slate-800"
  },
  {
    id: "gold",
    title: "Paket Gold (Pahlawan Generasi)",
    price: "Rp 10.000.000",
    benefits: [
      "5 Unit Tablet Android 10-inci Baru",
      "24 Bulan Paket Kuota Internet Unlimited",
      "Pendampingan Intensif & Tim Teknis Khusus",
      "Dashboard Pemantauan CSR Perusahaan Kustom",
      "Penempatan Logo Utama di Website GenBridge",
      "Sertifikat Penghargaan Sosial Resmi E-ESG"
    ],
    colorClass: "border-relawan-primary/40 bg-gradient-to-br from-indigo-500/15 via-white/80 to-violet-500/10 shadow-indigo-100/50 hover:border-relawan-primary hover:shadow-xl",
    badgeColor: "bg-indigo-100/80 text-relawan-primary border-indigo-200"
  }
];

export default function SponsorPage() {
  const { t, lang } = useLanguage();
  const [selectedPack, setSelectedPack] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [sponsorName, setSponsorName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleOpenCheckout = (pkg) => {
    setSelectedPack(pkg);
    setIsCheckoutOpen(true);
    setPaymentSuccess(false);
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (!sponsorName.trim() || !email.trim()) {
      const alertMsg = {
        ID: "Harap isi nama donatur dan email!",
        EN: "Please fill in donor name and email!",
        ZH: "请填写捐赠者姓名和电子邮件！",
        FR: "Veuillez remplir le nom du donateur et l'e-mail !",
        RU: "Пожалуйста, заполните имя спонсора и адрес электронной почты!"
      }[lang] || "Please fill in donor name and email!";
      alert(alertMsg);
      return;
    }
    setPaymentSuccess(true);
  };

  const getTranslatedPackages = () => {
    return PACKAGES.map((pkg) => {
      let title = pkg.title;
      let benefits = [...pkg.benefits];
      let price = pkg.price;

      if (pkg.id === "bronze") {
        title = {
          ID: "Paket Bronze (Peduli)",
          EN: "Bronze Package (Care)",
          ZH: "青铜礼包（关怀）",
          FR: "Forfait Bronze (Soin)",
          RU: "Бронзовый пакет (Забота)"
        }[lang] || pkg.title;
        price = {
          ID: "Rp 2.500.000",
          EN: "Rp 2,500,000",
          ZH: "Rp 2,500,000",
          FR: "Rp 2.500.000",
          RU: "Rp 2 500 000"
        }[lang] || pkg.price;
        benefits = {
          ID: [
            "1 Unit Tablet Android 10-inci Baru",
            "6 Bulan Paket Kuota Internet Unlimited",
            "Instalasi Aplikasi Launcher GenBridge",
            "Laporan Kunjungan Awal Pendamping Panti"
          ],
          EN: [
            "1 New 10-inch Android Tablet Unit",
            "6 Months Unlimited Internet Data Package",
            "GenBridge Launcher App Installation",
            "Initial Caregiver Nursing Home Visit Report"
          ],
          ZH: [
            "1台全新10英寸Android平板电脑",
            "6个月无限网络流量套餐",
            "安装 GenBridge 启动器应用",
            "敬老院陪护人员首次访问报告"
          ],
          FR: [
            "1 nouvelle tablette Android de 10 pouces",
            "Forfait Internet illimité de 6 mois",
            "Installation de l'application GenBridge Launcher",
            "Rapport de visite initiale de l'accompagnateur"
          ],
          RU: [
            "1 новый 10-дюймовый планшет Android",
            "6 месяцев безлимитного интернет-пакета",
            "Установка лаунчера GenBridge",
            "Отчет о первом посещении дома престарелых куратором"
          ]
        }[lang] || pkg.benefits;
      } else if (pkg.id === "silver") {
        title = {
          ID: "Paket Silver (Penyambung)",
          EN: "Silver Package (Connector)",
          ZH: "白银礼包（连接器）",
          FR: "Forfait Silver (Connecteur)",
          RU: "Серебряный пакет (Связующий)"
        }[lang] || pkg.title;
        price = {
          ID: "Rp 5.000.000",
          EN: "Rp 5,000,000",
          ZH: "Rp 5,000,000",
          FR: "Rp 5.000.000",
          RU: "Rp 5 000 000"
        }[lang] || pkg.price;
        benefits = {
          ID: [
            "2 Unit Tablet Android 10-inci Baru",
            "12 Bulan Paket Kuota Internet Unlimited",
            "Pendampingan & Pelatihan Staf Panti",
            "Laporan Log Panggilan Bulanan",
            "Logo Sponsor di Papan Beranda Panti"
          ],
          EN: [
            "2 New 10-inch Android Tablet Units",
            "12 Months Unlimited Internet Data Package",
            "Nursing Home Staff Assistance & Training",
            "Monthly Call Log Reports",
            "Sponsor Logo on Nursing Home Homeboard"
          ],
          ZH: [
            "2台全新10英寸Android平板电脑",
            "12个月无限网络流量套餐",
            "敬老院工作人员协助与培训",
            "每月通话日志报告",
            "在敬老院主板上展示赞助商标志"
          ],
          FR: [
            "2 nouvelles tablettes Android de 10 pouces",
            "Forfait Internet illimité de 12 mois",
            "Assistance et formation du personnel de l'établissement",
            "Rapports mensuels des journaux d'appels",
            "Logo du sponsor sur le panneau de l'établissement"
          ],
          RU: [
            "2 новых 10-дюймовых планшета Android",
            "12 месяцев безлимитного интернет-пакета",
            "Помощь и обучение персонала дома престарелых",
            "Ежемесячные отчеты о звонках",
            "Логотип спонсора на главной доске дома престарелых"
          ]
        }[lang] || pkg.benefits;
      } else if (pkg.id === "gold") {
        title = {
          ID: "Paket Gold (Pahlawan Generasi)",
          EN: "Gold Package (Generation Hero)",
          ZH: "黄金礼包（世代英雄）",
          FR: "Forfait Gold (Héros des générations)",
          RU: "Золотой пакет (Герой поколений)"
        }[lang] || pkg.title;
        price = {
          ID: "Rp 10.000.000",
          EN: "Rp 10,000,000",
          ZH: "Rp 10,000,000",
          FR: "Rp 10.000.000",
          RU: "Rp 10 000 000"
        }[lang] || pkg.price;
        benefits = {
          ID: [
            "5 Unit Tablet Android 10-inci Baru",
            "24 Bulan Paket Kuota Internet Unlimited",
            "Pendampingan Intensif & Tim Teknis Khusus",
            "Dashboard Pemantauan CSR Perusahaan Kustom",
            "Penempatan Logo Utama di Website GenBridge",
            "Sertifikat Penghargaan Sosial Resmi E-ESG"
          ],
          EN: [
            "5 New 10-inch Android Tablet Units",
            "24 Months Unlimited Internet Data Package",
            "Intensive Assistance & Dedicated Technical Team",
            "Custom Corporate CSR Monitoring Dashboard",
            "Main Logo Placement on GenBridge Website",
            "Official E-ESG Social Recognition Certificate"
          ],
          ZH: [
            "5台全新10英寸Android平板电脑",
            "24个月无限网络流量套餐",
            "深入协助和专属技术团队支持",
            "定制企业 CSR 监控仪表板",
            "在 GenBridge 网站上放置主标志",
            "官方 E-ESG 社会认可证书"
          ],
          FR: [
            "5 nouvelles tablettes Android de 10 pouces",
            "Forfait Internet illimité de 24 mois",
            "Assistance intensive et équipe technique dédiée",
            "Tableau de bord de suivi RSE personnalisé",
            "Placement du logo principal sur le site Web de GenBridge",
            "Certificat de reconnaissance sociale officiel E-ESG"
          ],
          RU: [
            "5 новых 10-дюймовых планшетов Android",
            "24 месяца безлимитного интернет-пакета",
            "Интенсивная помощь и выделенная техподдержка",
            "Индивидуальный корпоративный дашборд мониторинга КСО",
            "Размещение главного логотипа на сайте GenBridge",
            "Официальный электронный сертификат ESG-признания"
          ]
        }[lang] || pkg.benefits;
      }

      return {
        ...pkg,
        title,
        price,
        benefits
      };
    });
  };

  const translatedPackages = getTranslatedPackages();
  const selectedTranslatedPack = selectedPack ? translatedPackages.find(p => p.id === selectedPack.id) : null;

  return (
    <div className="min-h-screen bg-relawan-bg flex flex-col font-sans selection:bg-relawan-primary selection:text-white">
      <title>{lang === "ID" ? "Sponsor CSR - GenBridge" : "CSR Sponsorship - GenBridge"}</title>
      <Navbar />
      <PageHero badge={t("sponsor_badge")} title={t("sponsor_title")} description={t("sponsor_desc")} />

      <main className="page-section flex-grow space-y-12">
        
        {/* Catalog Package Tiers */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {translatedPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`ui-card flex flex-col justify-between p-8 md:p-10 ${pkg.colorClass}`}
            >
              <div>
                <span className={`rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-wide ${pkg.badgeColor}`}>
                  {pkg.title}
                </span>

                <div className="mt-8">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">{t("sponsor_price_label")}</p>
                  <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">{pkg.price}</p>
                </div>

                <div className="w-full h-px bg-slate-200 my-6"></div>

                <ul className="space-y-4">
                  {pkg.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex gap-2.5 text-xs font-bold text-slate-700 items-start">
                      <span className="text-emerald-500 font-extrabold flex-shrink-0">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleOpenCheckout(pkg)}
                className="btn btn-primary mt-10 w-full"
              >
                <span>{t("sponsor_btn_select")}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </section>

        {/* CSR Impact & Trust Indicators */}
        <section className="ui-card grid grid-cols-1 gap-8 p-8 md:grid-cols-3 md:p-12">
          <div className="flex gap-4">
            <div className="icon-box">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">{t("sponsor_esg_title")}</h4>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{t("sponsor_esg_desc")}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="icon-box">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">{t("sponsor_trans_title")}</h4>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{t("sponsor_trans_desc")}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="icon-box-warm icon-box">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">{t("sponsor_branding_title")}</h4>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{t("sponsor_branding_desc")}</p>
            </div>
          </div>
        </section>

        {/* Corporate Trust Logo Grid (Mock Partners) */}
        <section className="space-y-6">
          <h4 className="text-center text-xs font-medium uppercase tracking-wide text-slate-500">{t("sponsor_trust_corporate")}</h4>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {["Telkom Nusantara", "Bank Rakyat Jaya", "Astra Lestari", "Lestari Foundation"].map((name) => (
              <div key={name} className="ui-card flex items-center justify-center py-6 px-3 text-center text-xs font-medium text-slate-500">
                {name}
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Checkout Drawer (Modal) */}
      {isCheckoutOpen && selectedTranslatedPack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="ui-card max-h-[90vh] w-full max-w-md overflow-y-auto p-6 md:p-8 space-y-6">
            
            {paymentSuccess ? (
              /* Success Screen */
              <div className="text-center py-8 space-y-5">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="font-display text-xl font-semibold text-slate-900">{t("sponsor_success_title")}</h3>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-600">
                  {lang === "ID" ? (
                    <>Terima kasih kepada <strong>{sponsorName}</strong>. Simulasi donasi paket <strong>{selectedTranslatedPack.title}</strong> berhasil. Tim hubungan kemitraan sosial GenBridge akan mengirim dokumen PKS dan instruksi transfer VA ke email <strong>{email}</strong> dalam waktu dekat.</>
                  ) : lang === "ZH" ? (
                    <>感谢 <strong>{sponsorName}</strong>。成功模拟捐赠了 <strong>{selectedTranslatedPack.title}</strong> 套餐。GenBridge 社交合伙团队将在近期内将PKS协议和虚拟账号支付指南发送到您的邮箱 <strong>{email}</strong>。</>
                  ) : lang === "FR" ? (
                    <>Merci à <strong>{sponsorName}</strong>. Le don simulé du forfait <strong>{selectedTranslatedPack.title}</strong> a réussi. L&apos;équipe des partenariats sociaux de GenBridge enverra prochainement l&apos;accord de partenariat et les instructions de transfert par compte virtuel à l&apos;adresse e-mail <strong>{email}</strong>.</>
                  ) : lang === "RU" ? (
                    <>Благодарим <strong>{sponsorName}</strong>. Эмуляция пожертвования по пакету <strong>{selectedTranslatedPack.title}</strong> прошла успешно. Социальная команда GenBridge в ближайшее время отправит соглашение о партнерстве и инструкции по переводу на виртуальный счет на электронную почту <strong>{email}</strong>.</>
                  ) : (
                    <>Thank you to <strong>{sponsorName}</strong>. Simulated donation of <strong>{selectedTranslatedPack.title}</strong> package was successful. GenBridge social partnership team will send the partnership agreement and virtual account transfer instructions to your email <strong>{email}</strong> shortly.</>
                  )}
                </p>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="btn btn-primary text-sm"
                >
                  {t("sponsor_success_btn")}
                </button>
              </div>
            ) : (
              /* Checkout Form Drawer */
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">{t("sponsor_drawer_title")}</h3>
                    <p className="text-[10px] text-slate-500 font-semibold">{selectedTranslatedPack.title}</p>
                  </div>
                  <button
                    onClick={() => setIsCheckoutOpen(false)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-500 py-1 px-2.5 rounded-lg cursor-pointer font-bold"
                  >
                    {t("sponsor_drawer_cancel")}
                  </button>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span>{t("sponsor_drawer_price_lbl")}</span>
                    <span className="font-semibold text-relawan-primary">{selectedTranslatedPack.price}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>{t("sponsor_drawer_infra")}</span>
                    <span>{t("sponsor_drawer_infra_desc")}</span>
                  </div>
                </div>

                <form onSubmit={handlePay} className="space-y-4 text-xs font-semibold text-slate-700">
                  <div>
                    <label className="block mb-1.5" htmlFor="spons-name">{t("sponsor_drawer_lbl_name")}</label>
                    <input
                      type="text"
                      id="spons-name"
                      value={sponsorName}
                      onChange={(e) => setSponsorName(e.target.value)}
                      placeholder={t("sponsor_drawer_ph_name")}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block mb-1.5" htmlFor="spons-email">{t("sponsor_drawer_lbl_email")}</label>
                    <input
                      type="email"
                      id="spons-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("sponsor_drawer_ph_email")}
                      className="input-field"
                      required
                    />
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-[10px] text-slate-500 font-medium leading-relaxed">
                    {t("sponsor_drawer_note")}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-full"
                  >
                    {t("sponsor_drawer_btn")}
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <PageFooter />
    </div>
  );
}
