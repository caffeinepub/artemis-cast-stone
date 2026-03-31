interface Props {
  adminMode: boolean;
}

const pillars = [
  {
    icon: (
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "CRAFTSMANSHIP",
    text: "Every piece is hand-finished by master artisans who have perfected the art of cast stone over generations. Our attention to detail ensures no two pieces are identical, each bearing the signature marks of skilled hands.",
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "DURABILITY",
    text: "With a compressive strength exceeding 40 MPa and tested to AS3600 standards, Artemis cast stone products are engineered to endure Australian conditions for 50+ years without deterioration.",
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M2 12h20" />
        <path d="M12 2v20" />
        <path d="M4.93 4.93l14.14 14.14" />
        <path d="M19.07 4.93L4.93 19.07" />
      </svg>
    ),
    title: "DESIGN",
    text: "From simple cube planters to complex facade elements and 3D screens, Artemis works closely with Australia's leading architects and designers to realise bespoke visions in enduring cast stone.",
  },
];

export default function About({ adminMode }: Props) {
  return (
    <section id="about" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
              OUR PHILOSOPHY
            </span>
            <h2
              className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4"
              contentEditable={adminMode}
              suppressContentEditableWarning
            >
              WHERE STONE
              <br />
              MEETS SOUL
            </h2>
          </div>
          <p
            className="font-sans text-sm text-muted-foreground leading-relaxed max-w-md tracking-wide"
            contentEditable={adminMode}
            suppressContentEditableWarning
          >
            Founded in 1999, Artemis Cast Stone has grown from a small Sydney
            workshop into Australia's premier manufacturer of architectural cast
            stone. Every product we make carries the weight of 25 years of
            expertise.
          </p>
        </div>

        {/* Stone texture image banner */}
        <div className="w-full h-48 mb-20 overflow-hidden relative">
          <img
            src="/assets/generated/stone-texture-closeup.dim_800x800.jpg"
            alt="Cast stone surface texture detail"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif text-[clamp(1.5rem,4vw,3rem)] tracking-[0.3em] uppercase text-white/80 text-center">
              CRAFTED IN AUSTRALIA
            </span>
          </div>
        </div>

        <div className="w-full h-px bg-border mb-20" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              data-ocid={`about.item.${i + 1}`}
              className="p-10 border-border border-b md:border-b-0 md:border-r last:border-r-0 group hover:bg-card transition-colors duration-300"
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {pillar.icon}
              </div>
              <h3
                className="font-sans text-sm tracking-[0.3em] uppercase text-foreground mb-4 font-medium"
                contentEditable={adminMode}
                suppressContentEditableWarning
              >
                {pillar.title}
              </h3>
              <p
                className="font-sans text-sm text-muted-foreground leading-relaxed tracking-wide"
                contentEditable={adminMode}
                suppressContentEditableWarning
              >
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
