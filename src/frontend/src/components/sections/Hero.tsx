interface Props {
  adminMode: boolean;
}

export default function Hero({ adminMode }: Props) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-planters.dim_1600x900.jpg"
          alt="Luxury cast stone planters on architectural terrace"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="animate-fadeInUp">
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase border border-primary/40 px-4 py-2 inline-block mb-10">
              THE NEW ERA OF CAST STONE
            </span>
          </div>

          <h1
            className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight uppercase mb-8 animate-fadeInUp-delay-1"
            contentEditable={adminMode}
            suppressContentEditableWarning
          >
            <span className="block text-foreground">MASTERING</span>
            <span className="block text-foreground">FORM.</span>
            <span className="block text-primary">DEFINING</span>
            <span className="block text-foreground">SPACES.</span>
          </h1>

          <p
            className="font-sans text-base text-muted-foreground leading-relaxed max-w-lg mb-12 tracking-wide animate-fadeInUp-delay-2"
            contentEditable={adminMode}
            suppressContentEditableWarning
          >
            Artemis Cast Stone creates premium architectural cast stone products
            for landscape and built environments. Crafted in Australia for over
            25 years.
          </p>

          <div className="flex flex-wrap gap-4 animate-fadeInUp-delay-3">
            <a
              href="#planters"
              data-ocid="hero.primary_button"
              className="font-sans text-[11px] tracking-[0.3em] uppercase border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              DISCOVER ARTEMIS
            </a>
            <a
              href="#contact"
              data-ocid="hero.secondary_button"
              className="font-sans text-[11px] tracking-[0.3em] uppercase border border-foreground/20 text-muted-foreground px-8 py-4 hover:border-foreground/60 hover:text-foreground transition-all duration-300"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-muted-foreground">
          SCROLL
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  );
}
