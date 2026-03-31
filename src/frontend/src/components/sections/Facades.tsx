interface Props {
  adminMode: boolean;
}

const projects = [
  {
    title: "The Gardens",
    location: "Sydney, NSW",
    type: "Residential Facade",
    desc: "A landmark residential development in Sydney's leafy north shore. Artemis supplied over 2,400 linear metres of custom fluted facade panels, creating a seamless rhythm across eight building facades.",
    specs: {
      area: "3,200 m²",
      panels: "2,400 lm",
      finish: "Honed / Sand Stone",
      year: "2023",
    },
    image: "/assets/generated/facade-screens.dim_1200x800.jpg",
  },
  {
    title: "Parkview Residences",
    location: "Melbourne, VIC",
    type: "3D Screen System",
    desc: "Bespoke geometric 3D screen panels provide privacy screening and architectural interest across the building's western facade. The angular forms cast dramatic shadow patterns throughout the day.",
    specs: {
      area: "1,850 m²",
      panels: "920 units",
      finish: "Board Formed / Charcoal",
      year: "2022",
    },
    image: "/assets/generated/garden-showcase.dim_1400x900.jpg",
  },
  {
    title: "The Crown Tower",
    location: "Brisbane, QLD",
    type: "Commercial Cladding",
    desc: "The Crown Tower's distinctive crown-inspired upper levels feature Artemis's proprietary interlocking panel system. Acid-etched Ash White panels create a luminous quality against the Queensland sky.",
    specs: {
      area: "5,600 m²",
      panels: "4,200 units",
      finish: "Acid Etched / Ash White",
      year: "2023",
    },
    image: "/assets/generated/facade-screens.dim_1200x800.jpg",
  },
  {
    title: "Riverside Walk",
    location: "Perth, WA",
    type: "Public Realm",
    desc: "An ambitious public realm project along the Swan River foreshore. Custom cast stone seating, planters, and screen elements create a cohesive landscape that will endure the harsh Perth conditions.",
    specs: {
      area: "800 m²",
      panels: "350 units",
      finish: "Bush Hammered / Desert Gold",
      year: "2024",
    },
    image: "/assets/generated/garden-showcase.dim_1400x900.jpg",
  },
];

export default function Facades({ adminMode }: Props) {
  return (
    <section id="facades" className="py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
            CASE STUDIES
          </span>
          <h2
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4"
            contentEditable={adminMode}
            suppressContentEditableWarning
          >
            FACADES &<br />
            3D SCREENS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
          {projects.map((project, i) => (
            <div
              key={project.title}
              data-ocid={`facades.item.${i + 1}`}
              className="group bg-card hover:bg-muted/30 transition-colors duration-300"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="font-sans text-[9px] tracking-[0.3em] text-primary uppercase border border-primary/40 px-3 py-1.5 bg-black/40 backdrop-blur-sm">
                    {project.type}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3
                      className="font-serif text-2xl uppercase tracking-wide text-foreground"
                      contentEditable={adminMode}
                      suppressContentEditableWarning
                    >
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs text-primary tracking-[0.2em] uppercase mt-1">
                      {project.location}
                    </p>
                  </div>
                </div>

                <p
                  className="font-sans text-sm text-muted-foreground leading-relaxed tracking-wide mb-6"
                  contentEditable={adminMode}
                  suppressContentEditableWarning
                >
                  {project.desc}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
                  {Object.entries(project.specs).map(([key, val]) => (
                    <div key={key}>
                      <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
                        {key}
                      </p>
                      <p className="font-sans text-sm text-foreground">{val}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            data-ocid="facades.primary_button"
            className="font-sans text-[11px] tracking-[0.3em] uppercase border border-primary text-primary px-10 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300 inline-block"
          >
            DISCUSS YOUR FACADE PROJECT
          </a>
        </div>
      </div>
    </section>
  );
}
