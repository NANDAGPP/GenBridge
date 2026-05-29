export default function PageHero({ badge, title, description, children, accent = "relawan" }) {
  const badgeClass =
    accent === "lansia"
      ? "bg-lansia-primary/10 border border-lansia-primary/20 text-lansia-primary"
      : accent === "emerald"
        ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
        : "bg-relawan-primary/10 border border-relawan-primary/20 text-relawan-primary";

  return (
    <section className="bg-gradient-to-b from-white via-white/95 to-slate-50/80 py-20 md:py-24 px-6 md:px-12 border-b border-slate-200/40 text-center relative overflow-hidden">
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[700px] h-[350px] organic-blob bg-relawan-primary/6 blur-[80px] -z-10 pointer-events-none animate-pulse-soft" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[200px] h-[200px] organic-blob bg-lansia-primary/5 blur-[60px] -z-10 pointer-events-none animate-float-gentle" />
      <div className="max-w-4xl mx-auto space-y-5 relative animate-fade-in-up">
        {badge ? (
          <span className={`${badgeClass} text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-sm animate-fade-in-scale`}>
            {badge}
          </span>
        ) : null}
        <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-black font-display tracking-tight text-slate-900 leading-[1.1] mt-2">
          {title}
        </h1>
        {description ? (
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-medium opacity-0 animate-fade-in-up stagger-2">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
