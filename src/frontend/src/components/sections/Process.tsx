interface Props {
  adminMode: boolean;
}

const steps = [
  {
    number: "01",
    title: "DESIGN CONSULTATION",
    desc: "Our technical team works closely with architects and designers to understand project requirements, spatial constraints, and aesthetic goals. Custom specification drawings are produced for every bespoke order.",
    icon: (
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "MOULD CREATION",
    desc: "CNC machined precision moulds are fabricated from our design drawings. Our in-house tooling facility uses five-axis CNC machinery to achieve tolerances of ±0.5mm. Complex 3D profiles are achievable.",
    icon: (
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 3v18" />
        <path d="M15 3v18" />
        <path d="M3 9h18" />
        <path d="M3 15h18" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "CASTING & CURING",
    desc: "Our proprietary mix design combines Portland cement, fine aggregates, and selected mineral oxides. Each pour is vibrated and screeded to eliminate voids. A 28-day controlled cure cycle ensures full strength development.",
    icon: (
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M12 2a10 10 0 0 1 10 10" />
        <path d="M12 2a10 10 0 0 0-10 10" />
        <path d="M12 22a10 10 0 0 0 10-10" />
        <path d="M12 22a10 10 0 0 1-10-10" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "QUALITY INSPECTION",
    desc: "Every piece is individually inspected by our quality control team before leaving our Wetherill Park facility. Dimensional checks, surface finish assessment, and strength spot-testing are standard for all orders.",
    icon: (
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function Process({ adminMode }: Props) {
  return (
    <section id="process" className="py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
              HOW WE WORK
            </span>
            <h2
              className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4"
              contentEditable={adminMode}
              suppressContentEditableWarning
            >
              THE ARTEMIS
              <br />
              PROCESS
            </h2>
          </div>
          <div className="relative overflow-hidden h-64 lg:h-56">
            <img
              src="/assets/generated/craftsmanship-process.dim_1200x800.jpg"
              alt="Artisan crafting cast stone"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-card/80 to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {steps.map((step, i) => (
            <div
              key={step.number}
              data-ocid={`process.item.${i + 1}`}
              className="bg-card p-10 group relative overflow-hidden hover:bg-muted/20 transition-colors"
            >
              <div className="absolute -top-2 -right-2 font-serif text-[8rem] leading-none text-foreground/3 select-none pointer-events-none">
                {step.number}
              </div>
              <div className="relative z-10">
                <div className="text-primary mb-6">{step.icon}</div>
                <div className="font-sans text-[10px] tracking-[0.4em] text-primary mb-3">
                  STEP {step.number}
                </div>
                <h3
                  className="font-sans text-xs tracking-[0.25em] uppercase text-foreground font-medium mb-4 leading-relaxed"
                  contentEditable={adminMode}
                  suppressContentEditableWarning
                >
                  {step.title}
                </h3>
                <p
                  className="font-sans text-xs text-muted-foreground leading-relaxed tracking-wide"
                  contentEditable={adminMode}
                  suppressContentEditableWarning
                >
                  {step.desc}
                </p>
              </div>
              {i < 3 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20">
                  <div className="w-4 h-4 border-r-2 border-t-2 border-primary/30 rotate-45" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
