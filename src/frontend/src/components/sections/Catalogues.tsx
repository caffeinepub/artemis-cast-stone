interface Props {
  adminMode: boolean;
}

const catalogues = [
  {
    title: "Planters Catalogue 2024",
    desc: "Complete range of cast stone planters, containers, and urns. Includes all product codes, sizes, weights, and finish options.",
    pages: "48 pages",
    format: "PDF",
    gradient: "from-stone-800 to-stone-950",
  },
  {
    title: "Facades & Cladding Systems",
    desc: "Full technical documentation for Artemis facade panel systems, 3D screens, and architectural cladding elements.",
    pages: "32 pages",
    format: "PDF",
    gradient: "from-zinc-800 to-zinc-950",
  },
  {
    title: "Technical Specification Manual",
    desc: "Engineering data, installation guidelines, structural fixing details, and full compliance documentation for specifiers.",
    pages: "64 pages",
    format: "PDF",
    gradient: "from-neutral-800 to-neutral-950",
  },
];

export default function Catalogues({ adminMode }: Props) {
  return (
    <section id="catalogues" className="py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
            RESOURCES
          </span>
          <h2
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4"
            contentEditable={adminMode}
            suppressContentEditableWarning
          >
            CATALOGUES &amp;
            <br />
            DOWNLOADS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {catalogues.map((cat, i) => (
            <div
              key={cat.title}
              data-ocid={`catalogues.item.${i + 1}`}
              className="bg-card group"
            >
              <div
                className={`h-64 bg-gradient-to-br ${cat.gradient} relative overflow-hidden flex items-center justify-center`}
              >
                <svg
                  aria-hidden="true"
                  width="64"
                  height="80"
                  viewBox="0 0 64 80"
                  fill="none"
                  className="opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                >
                  <rect
                    x="4"
                    y="2"
                    width="44"
                    height="56"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path d="M44 2l16 16" stroke="currentColor" strokeWidth="2" />
                  <rect
                    x="44"
                    y="2"
                    width="16"
                    height="16"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  <line
                    x1="12"
                    y1="26"
                    x2="40"
                    y2="26"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <line
                    x1="12"
                    y1="34"
                    x2="40"
                    y2="34"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <line
                    x1="12"
                    y1="42"
                    x2="28"
                    y2="42"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <div className="absolute top-4 right-4">
                  <span className="font-sans text-[9px] tracking-[0.3em] text-primary border border-primary/40 px-2 py-1 uppercase">
                    {cat.format}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h3
                  className="font-serif text-xl uppercase tracking-wide text-foreground mb-3"
                  contentEditable={adminMode}
                  suppressContentEditableWarning
                >
                  {cat.title}
                </h3>
                <p
                  className="font-sans text-xs text-muted-foreground leading-relaxed tracking-wide mb-4"
                  contentEditable={adminMode}
                  suppressContentEditableWarning
                >
                  {cat.desc}
                </p>
                <p className="font-sans text-[10px] text-primary tracking-[0.2em] uppercase mb-6">
                  {cat.pages}
                </p>

                <button
                  type="button"
                  data-ocid="catalogues.primary_button"
                  onClick={() =>
                    alert(
                      `Downloading "${cat.title}"... This is a demo — no file is available.`,
                    )
                  }
                  className="w-full font-sans text-[11px] tracking-[0.3em] uppercase border border-border text-muted-foreground px-6 py-3.5 hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  DOWNLOAD
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
