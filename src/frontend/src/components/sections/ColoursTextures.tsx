interface Props {
  adminMode: boolean;
}

const standardColours = [
  { name: "Ash White", hex: "#F5F0EA", desc: "Clean & minimal" },
  { name: "Warm Beige", hex: "#D4B896", desc: "Natural warmth" },
  { name: "Sand Stone", hex: "#C4A882", desc: "Earthy classic" },
  { name: "Terracotta", hex: "#C2714F", desc: "Mediterranean" },
  { name: "Charcoal Grey", hex: "#5A5A5A", desc: "Modern edge" },
  { name: "Slate Blue", hex: "#7D8E9E", desc: "Cool tranquil" },
  { name: "Antique Cream", hex: "#EAE0CC", desc: "Timeless elegance" },
  { name: "Burnt Sienna", hex: "#A0522D", desc: "Rich & bold" },
  { name: "Forest Green", hex: "#4A6741", desc: "Natural lush" },
  { name: "Midnight Black", hex: "#1A1A1A", desc: "Dramatic depth" },
  { name: "Desert Gold", hex: "#C9A84C", desc: "Warm luminous" },
  { name: "Rose Quartz", hex: "#D4A5A0", desc: "Soft blush" },
  { name: "Olive Stone", hex: "#8B8A5A", desc: "Earthy neutral" },
  { name: "Cobalt Mist", hex: "#6B8BAE", desc: "Blue haze" },
  { name: "Pearl White", hex: "#F0EBE0", desc: "Luminous pure" },
];

const specialTextures = [
  {
    name: "Acid Etched",
    desc: "Chemical micro-texture surface",
    pattern: "radial",
  },
  {
    name: "Bush Hammered",
    desc: "Mechanically textured rough face",
    pattern: "dots",
  },
  {
    name: "Sandblasted",
    desc: "Uniform granular matt finish",
    pattern: "grain",
  },
  {
    name: "Polished",
    desc: "High-gloss smooth mirror finish",
    pattern: "smooth",
  },
  { name: "Ribbed", desc: "Parallel channel profile", pattern: "lines" },
  { name: "Board Formed", desc: "Timber grain impression", pattern: "wood" },
  {
    name: "Exposed Aggregate",
    desc: "Natural stone aggregate visible",
    pattern: "aggregate",
  },
  { name: "Honed", desc: "Satin smooth matte finish", pattern: "honed" },
  { name: "Split Face", desc: "Natural broken stone face", pattern: "split" },
  { name: "Tumbled", desc: "Aged & worn surface quality", pattern: "tumbled" },
  {
    name: "Travertine",
    desc: "Void & fill classical finish",
    pattern: "travertine",
  },
  { name: "Fluted", desc: "Curved parallel column grooves", pattern: "fluted" },
];

function TextureCard({
  name,
  desc,
  pattern,
}: { name: string; desc: string; pattern: string }) {
  const getPatternBg = (p: string) => {
    const patterns: Record<string, string> = {
      radial:
        "radial-gradient(circle at 50% 50%, #3A332E 1px, transparent 1px), radial-gradient(circle at 50% 50%, transparent 0, #2A2420 0)",
      dots: "radial-gradient(circle, #5A4A3A 1px, transparent 1px)",
      grain:
        "repeating-linear-gradient(45deg, #3A332E 0px, #3A332E 1px, #2A2420 1px, #2A2420 4px)",
      smooth: "linear-gradient(135deg, #4A3E34 0%, #2A2420 50%, #3A332E 100%)",
      lines:
        "repeating-linear-gradient(0deg, transparent, transparent 6px, #3A332E 6px, #3A332E 7px)",
      wood: "repeating-linear-gradient(90deg, #3A2E22 0px, #3A2E22 2px, #2A2018 2px, #2A2018 12px)",
      aggregate:
        "radial-gradient(ellipse at 20% 30%, #5A4A3A 2px, transparent 2px), radial-gradient(ellipse at 70% 60%, #4A3A2A 2px, transparent 2px), radial-gradient(ellipse at 50% 80%, #3A2A1A 2px, transparent 2px)",
      honed: "linear-gradient(160deg, #3A332E 0%, #2A2420 60%, #322C28 100%)",
      split:
        "repeating-linear-gradient(170deg, #4A3E34 0px, #2A2420 3px, #3A332E 6px)",
      tumbled: "radial-gradient(ellipse at 30% 40%, #4A3E34 20%, #2A2420 70%)",
      travertine:
        "repeating-radial-gradient(ellipse at 50% 50%, #3A332E 0, #3A332E 2px, #2A2420 2px, #2A2420 10px)",
      fluted:
        "repeating-linear-gradient(0deg, transparent, transparent 10px, #3A332E 10px, #3A332E 11px, transparent 11px, transparent 16px, #4A3E34 16px, #4A3E34 17px)",
    };
    return patterns[p] || patterns.smooth;
  };

  return (
    <div className="group overflow-hidden border border-border hover:border-primary/40 transition-all duration-300">
      <div
        className="h-28 w-full"
        style={{
          background: getPatternBg(pattern),
          backgroundSize: "20px 20px",
        }}
      />
      <div className="p-4">
        <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-foreground mb-1">
          {name}
        </h4>
        <p className="font-sans text-[10px] text-muted-foreground tracking-wide">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function ColoursTextures({ adminMode }: Props) {
  return (
    <section id="colours" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header with swatch image */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
              FINISH PALETTE
            </span>
            <h2
              className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4"
              contentEditable={adminMode}
              suppressContentEditableWarning
            >
              COLOURS &<br />
              TEXTURES
            </h2>
          </div>
          <div className="relative overflow-hidden h-48">
            <img
              src="/assets/generated/colour-swatches.dim_1000x700.jpg"
              alt="Cast stone colour and finish samples"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background/40" />
          </div>
        </div>

        {/* Standard Colours */}
        <div className="mb-20">
          <h3 className="font-sans text-xs tracking-[0.35em] uppercase text-muted-foreground mb-8 flex items-center gap-4">
            STANDARD COLOURS
            <span className="flex-1 h-px bg-border" />
            <span className="text-primary">15</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px bg-border">
            {standardColours.map((colour, i) => (
              <div
                key={colour.name}
                data-ocid={`colours.item.${i + 1}`}
                className="group bg-card hover:bg-card/80 transition-colors cursor-pointer"
              >
                <div
                  className="h-20 w-full group-hover:scale-y-110 transition-transform duration-300 origin-bottom"
                  style={{ backgroundColor: colour.hex }}
                />
                <div className="p-3">
                  <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-foreground">
                    {colour.name}
                  </p>
                  <p className="font-sans text-[9px] text-muted-foreground mt-0.5">
                    {colour.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Textures */}
        <div>
          <h3 className="font-sans text-xs tracking-[0.35em] uppercase text-muted-foreground mb-8 flex items-center gap-4">
            SPECIAL TEXTURES
            <span className="flex-1 h-px bg-border" />
            <span className="text-primary">12</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {specialTextures.map((texture) => (
              <TextureCard key={texture.name} {...texture} />
            ))}
          </div>
        </div>

        <p className="mt-10 font-sans text-xs text-muted-foreground tracking-wide">
          * Custom colours available on request. Minimum order quantities apply.
          Colour matching to Dulux, Resene, and custom RAL codes available.
        </p>
      </div>
    </section>
  );
}
