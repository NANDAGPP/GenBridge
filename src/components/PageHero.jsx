export default function PageHero({ badge, title, description, children }) {
  return (
    <section className="border-b border-slate-200 bg-white py-14 md:py-16 text-center">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        {badge ? <span className="section-eyebrow">{badge}</span> : null}
        <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
