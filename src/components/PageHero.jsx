export default function PageHero({ badge, title, description, children, accent = "relawan" }) {
  const badgeClass =
    accent === "lansia"
      ? "bg-lansia-primary/10 border border-lansia-primary/20 text-lansia-primary"
      : accent === "emerald"
        ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
        : "bg-relawan-primary/10 border border-relawan-primary/20 text-relawan-primary";

  return (
    <section className="bg-gradient-to-b from-white via-white/95 to-slate-50/80 py-16 px-6 md:px-12 border-b border-slate-200/60 text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-relawan-primary/8 blur-3xl -z-10 pointer-events-none" />
      <div className="max-w-4xl mx-auto space-y-4 relative">
        {badge ? (
          <span className={`${badgeClass} text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-sm`}>
            {badge}
          </span>
        ) : null}
        <h1 className="text-4xl md:text-5xl font-black font-display tracking-tight text-slate-900 leading-tight mt-2">
          {title}
        </h1>
        {description ? (
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-medium">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
