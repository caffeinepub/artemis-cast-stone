const studios = [
  "WOODS BAGOT",
  "HASSELL",
  "FJMT",
  "SJB",
  "ALLEN JACK + COTTIER",
  "BVN ARCHITECTURE",
  "GENSLER SYDNEY",
  "ELENBERG FRASER",
  "FENDER KATSALIDIS",
  "COX ARCHITECTURE",
  "DENTON CORKER MARSHALL",
  "ROBERTSON + HINDMARSH",
];

export default function ClientStudios() {
  const doubled = [
    ...studios.map((s) => ({ name: s, key: `a-${s}` })),
    ...studios.map((s) => ({ name: s, key: `b-${s}` })),
  ];

  return (
    <section
      id="clients"
      className="bg-card border-t border-b border-border overflow-hidden"
    >
      {/* Studio image banner */}
      <div className="relative h-64 overflow-hidden">
        <img
          src="/assets/generated/client-studio.dim_1200x800.jpg"
          alt="Designer's studio with cast stone samples"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-card" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-white/80 text-center mb-4">
            TRUSTED BY LEADING ARCHITECTS &amp; DESIGNERS
          </p>
          <p className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] tracking-wide uppercase text-white text-center">
            CLIENT STUDIOS
          </p>
        </div>
      </div>

      <div className="py-12 relative overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((studio) => (
            <div key={studio.key} className="flex items-center flex-shrink-0">
              <span className="font-serif text-xl tracking-[0.15em] text-foreground/40 hover:text-primary transition-colors duration-300 cursor-default px-10">
                {studio.name}
              </span>
              <span className="text-primary/30 text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
