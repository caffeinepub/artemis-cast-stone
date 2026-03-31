import { useState } from "react";

interface Props {
  adminMode: boolean;
}

type Filter = "ALL" | "SQUARE" | "ROUND" | "RECTANGULAR" | "CUSTOM";

const planters = [
  {
    name: "MESA",
    shape: "SQUARE",
    desc: "Square tapered",
    sizes: "400–800mm",
    codes: ["MESA-400", "MESA-600", "MESA-800"],
    weights: ["28kg", "68kg", "145kg"],
    gradient: "from-stone-700 to-stone-900",
  },
  {
    name: "ATLAS",
    shape: "ROUND",
    desc: "Tall cylinder",
    sizes: "500–900mm",
    codes: ["ATLAS-500", "ATLAS-700", "ATLAS-900"],
    weights: ["35kg", "90kg", "180kg"],
    gradient: "from-neutral-700 to-neutral-900",
  },
  {
    name: "HELIOS",
    shape: "ROUND",
    desc: "Fluted bowl",
    sizes: "600–1000mm",
    codes: ["HELIOS-600", "HELIOS-800", "HELIOS-1000"],
    weights: ["42kg", "95kg", "195kg"],
    gradient: "from-amber-900 to-stone-900",
  },
  {
    name: "KIRA",
    shape: "RECTANGULAR",
    desc: "Low rectangle",
    sizes: "400–1200mm",
    codes: ["KIRA-400", "KIRA-800", "KIRA-1200"],
    weights: ["22kg", "55kg", "120kg"],
    gradient: "from-zinc-700 to-zinc-900",
  },
  {
    name: "NOMA",
    shape: "CUSTOM",
    desc: "Half-circle wall",
    sizes: "400–800mm",
    codes: ["NOMA-400", "NOMA-600", "NOMA-800"],
    weights: ["20kg", "50kg", "110kg"],
    gradient: "from-slate-700 to-slate-900",
  },
  {
    name: "PUNO",
    shape: "SQUARE",
    desc: "Tall square",
    sizes: "300–600mm",
    codes: ["PUNO-300", "PUNO-450", "PUNO-600"],
    weights: ["15kg", "38kg", "80kg"],
    gradient: "from-stone-600 to-stone-900",
  },
  {
    name: "RONDO",
    shape: "ROUND",
    desc: "Sphere planter",
    sizes: "400–700mm",
    codes: ["RONDO-400", "RONDO-550", "RONDO-700"],
    weights: ["30kg", "72kg", "145kg"],
    gradient: "from-neutral-600 to-neutral-900",
  },
  {
    name: "SANA",
    shape: "SQUARE",
    desc: "Square ribbed",
    sizes: "300–500mm",
    codes: ["SANA-300", "SANA-400", "SANA-500"],
    weights: ["18kg", "32kg", "58kg"],
    gradient: "from-amber-800 to-stone-900",
  },
  {
    name: "TALO",
    shape: "RECTANGULAR",
    desc: "Trough rectangular",
    sizes: "600–1500mm",
    codes: ["TALO-600", "TALO-1000", "TALO-1500"],
    weights: ["45kg", "98kg", "220kg"],
    gradient: "from-zinc-600 to-zinc-900",
  },
  {
    name: "VOLTA",
    shape: "ROUND",
    desc: "Oval tall",
    sizes: "400–800mm",
    codes: ["VOLTA-400", "VOLTA-600", "VOLTA-800"],
    weights: ["25kg", "62kg", "130kg"],
    gradient: "from-slate-600 to-slate-900",
  },
  {
    name: "ZARA",
    shape: "SQUARE",
    desc: "Cube smooth",
    sizes: "200–600mm",
    codes: ["ZARA-200", "ZARA-400", "ZARA-600"],
    weights: ["8kg", "35kg", "95kg"],
    gradient: "from-stone-700 to-zinc-900",
  },
  {
    name: "ALBA",
    shape: "CUSTOM",
    desc: "Pyramid tapered",
    sizes: "300–500mm",
    codes: ["ALBA-300", "ALBA-400", "ALBA-500"],
    weights: ["14kg", "25kg", "45kg"],
    gradient: "from-amber-900 to-neutral-900",
  },
  {
    name: "BORA",
    shape: "ROUND",
    desc: "Rounded square",
    sizes: "400–700mm",
    codes: ["BORA-400", "BORA-550", "BORA-700"],
    weights: ["28kg", "65kg", "138kg"],
    gradient: "from-zinc-700 to-stone-900",
  },
  {
    name: "CETO",
    shape: "ROUND",
    desc: "Cone planter",
    sizes: "400–700mm",
    codes: ["CETO-400", "CETO-550", "CETO-700"],
    weights: ["22kg", "55kg", "115kg"],
    gradient: "from-neutral-700 to-amber-900",
  },
  {
    name: "DUNE",
    shape: "CUSTOM",
    desc: "Sand dune shape",
    sizes: "500–900mm",
    codes: ["DUNE-500", "DUNE-700", "DUNE-900"],
    weights: ["38kg", "85kg", "175kg"],
    gradient: "from-stone-600 to-amber-900",
  },
  {
    name: "ECHO",
    shape: "CUSTOM",
    desc: "Hexagonal",
    sizes: "400–600mm",
    codes: ["ECHO-400", "ECHO-500", "ECHO-600"],
    weights: ["24kg", "42kg", "72kg"],
    gradient: "from-slate-700 to-stone-900",
  },
  {
    name: "FARO",
    shape: "ROUND",
    desc: "Pedestal round",
    sizes: "400–700mm",
    codes: ["FARO-400", "FARO-550", "FARO-700"],
    weights: ["32kg", "75kg", "155kg"],
    gradient: "from-stone-800 to-neutral-900",
  },
  {
    name: "GAIA",
    shape: "CUSTOM",
    desc: "Organic natural",
    sizes: "500–800mm",
    codes: ["GAIA-500", "GAIA-650", "GAIA-800"],
    weights: ["40kg", "82kg", "160kg"],
    gradient: "from-amber-800 to-zinc-900",
  },
  {
    name: "HALO",
    shape: "ROUND",
    desc: "Ring/torus",
    sizes: "400–700mm",
    codes: ["HALO-400", "HALO-550", "HALO-700"],
    weights: ["18kg", "45kg", "92kg"],
    gradient: "from-neutral-800 to-slate-900",
  },
  {
    name: "INCA",
    shape: "SQUARE",
    desc: "Stepped pyramid",
    sizes: "300–600mm",
    codes: ["INCA-300", "INCA-450", "INCA-600"],
    weights: ["16kg", "40kg", "85kg"],
    gradient: "from-stone-700 to-amber-900",
  },
  {
    name: "JADE",
    shape: "RECTANGULAR",
    desc: "Slim tall rectangle",
    sizes: "200–400mm",
    codes: ["JADE-200", "JADE-300", "JADE-400"],
    weights: ["10kg", "22kg", "42kg"],
    gradient: "from-zinc-700 to-neutral-900",
  },
  {
    name: "KALO",
    shape: "CUSTOM",
    desc: "Teardrop",
    sizes: "400–700mm",
    codes: ["KALO-400", "KALO-550", "KALO-700"],
    weights: ["26kg", "60kg", "125kg"],
    gradient: "from-slate-600 to-stone-900",
  },
  {
    name: "LENA",
    shape: "ROUND",
    desc: "Wave bowl",
    sizes: "400–600mm",
    codes: ["LENA-400", "LENA-500", "LENA-600"],
    weights: ["20kg", "36kg", "60kg"],
    gradient: "from-stone-600 to-zinc-900",
  },
  {
    name: "MARA",
    shape: "SQUARE",
    desc: "Nested cubes",
    sizes: "400–800mm",
    codes: ["MARA-400", "MARA-600", "MARA-800"],
    weights: ["30kg", "72kg", "150kg"],
    gradient: "from-neutral-700 to-stone-900",
  },
  {
    name: "NAOS",
    shape: "ROUND",
    desc: "Amphora classic",
    sizes: "400–800mm",
    codes: ["NAOS-400", "NAOS-600", "NAOS-800"],
    weights: ["28kg", "65kg", "138kg"],
    gradient: "from-amber-900 to-slate-900",
  },
  {
    name: "OBLO",
    shape: "SQUARE",
    desc: "Oblique cut cube",
    sizes: "300–600mm",
    codes: ["OBLO-300", "OBLO-450", "OBLO-600"],
    weights: ["14kg", "36kg", "78kg"],
    gradient: "from-zinc-700 to-amber-900",
  },
  {
    name: "PILA",
    shape: "RECTANGULAR",
    desc: "Pillar tall",
    sizes: "200–400mm",
    codes: ["PILA-200", "PILA-300", "PILA-400"],
    weights: ["12kg", "26kg", "50kg"],
    gradient: "from-stone-800 to-zinc-900",
  },
  {
    name: "QUBE",
    shape: "SQUARE",
    desc: "Minimal cube",
    sizes: "150–400mm",
    codes: ["QUBE-150", "QUBE-250", "QUBE-400"],
    weights: ["5kg", "14kg", "38kg"],
    gradient: "from-neutral-800 to-stone-900",
  },
  {
    name: "RIVA",
    shape: "RECTANGULAR",
    desc: "Riveted industrial",
    sizes: "400–700mm",
    codes: ["RIVA-400", "RIVA-550", "RIVA-700"],
    weights: ["32kg", "74kg", "152kg"],
    gradient: "from-slate-700 to-zinc-900",
  },
  {
    name: "SOLA",
    shape: "ROUND",
    desc: "Sun-ray ridged",
    sizes: "400–700mm",
    codes: ["SOLA-400", "SOLA-550", "SOLA-700"],
    weights: ["28kg", "64kg", "132kg"],
    gradient: "from-amber-800 to-neutral-900",
  },
  {
    name: "TULA",
    shape: "CUSTOM",
    desc: "Tulip shaped",
    sizes: "300–600mm",
    codes: ["TULA-300", "TULA-450", "TULA-600"],
    weights: ["16kg", "38kg", "80kg"],
    gradient: "from-stone-700 to-amber-900",
  },
  {
    name: "UPTA",
    shape: "CUSTOM",
    desc: "Upturned bell",
    sizes: "300–500mm",
    codes: ["UPTA-300", "UPTA-400", "UPTA-500"],
    weights: ["12kg", "24kg", "44kg"],
    gradient: "from-zinc-700 to-stone-900",
  },
];

const filters: Filter[] = ["ALL", "SQUARE", "ROUND", "RECTANGULAR", "CUSTOM"];

export default function Planters({ adminMode }: Props) {
  const [active, setActive] = useState<Filter>("ALL");
  const [hovered, setHovered] = useState<string | null>(null);

  const filtered =
    active === "ALL" ? planters : planters.filter((p) => p.shape === active);

  return (
    <section id="planters" className="py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
            OUR COLLECTION
          </span>
          <h2
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4 mb-6"
            contentEditable={adminMode}
            suppressContentEditableWarning
          >
            PLANTERS &amp;
            <br />
            CONTAINERS
          </h2>
          <p className="font-sans text-sm text-muted-foreground max-w-2xl leading-relaxed tracking-wide">
            Thirty-two distinct families, each available in multiple sizes,
            finishes, and custom configurations. From intimate garden accents to
            monumental civic installations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-12" role="tablist">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              data-ocid="planters.tab"
              aria-selected={active === f}
              onClick={() => setActive(f)}
              className={`font-sans text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 border transition-all duration-200 ${
                active === f
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:border-muted-foreground"
              }`}
            >
              {f}
              {active !== "ALL" && f === active ? ` (${filtered.length})` : ""}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {filtered.map((planter, i) => (
            <div
              key={planter.name}
              data-ocid={`planters.item.${i + 1}`}
              className="relative bg-card overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHovered(planter.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className={`h-56 bg-gradient-to-br ${planter.gradient} flex items-center justify-center relative overflow-hidden`}
              >
                <div className="w-24 h-24 border border-foreground/10 rounded-sm opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <div
                  className={`absolute inset-0 bg-primary/10 backdrop-blur-[1px] flex flex-col items-center justify-center gap-3 transition-opacity duration-300 ${
                    hovered === planter.name ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {planter.codes.map((code, ci) => (
                    <div key={code} className="text-center">
                      <span className="font-sans text-[10px] tracking-[0.3em] text-primary uppercase">
                        {code}
                      </span>
                      <span className="font-sans text-[10px] text-muted-foreground ml-2">
                        {planter.weights[ci]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3
                    className="font-serif text-xl tracking-wide uppercase text-foreground"
                    contentEditable={adminMode}
                    suppressContentEditableWarning
                  >
                    {planter.name}
                  </h3>
                  <span className="font-sans text-[9px] tracking-[0.2em] text-primary border border-primary/40 px-2 py-1 uppercase">
                    {planter.shape}
                  </span>
                </div>
                <p className="font-sans text-xs text-muted-foreground tracking-wide mb-1">
                  {planter.desc}
                </p>
                <p className="font-sans text-xs text-muted-foreground/60 tracking-wide">
                  {planter.sizes}
                </p>
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="font-sans text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                    Cast Stone
                  </span>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            data-ocid="planters.primary_button"
            className="font-sans text-[11px] tracking-[0.3em] uppercase border border-primary text-primary px-10 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300 inline-block"
          >
            REQUEST FULL CATALOGUE
          </a>
        </div>
      </div>
    </section>
  );
}
