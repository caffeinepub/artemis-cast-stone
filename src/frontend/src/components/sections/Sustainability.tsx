interface Props {
  adminMode: boolean;
}

const stats = [
  { value: "85%", label: "Recycled aggregate content" },
  { value: "60%", label: "Lower carbon vs natural stone" },
  { value: "Zero", label: "Waste production process" },
  { value: "50+", label: "Year product lifespan" },
];

export default function Sustainability({ adminMode }: Props) {
  return (
    <section
      id="sustainability"
      className="py-32 bg-background relative overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 60% 50%, oklch(0.25 0.06 150 / 0.15) 0%, transparent 70%), radial-gradient(ellipse at 20% 80%, oklch(0.62 0.09 67 / 0.08) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
              RESPONSIBILITY
            </span>
            <h2
              className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4 mb-8"
              contentEditable={adminMode}
              suppressContentEditableWarning
            >
              BUILT TO
              <br />
              LAST. BUILT
              <br />
              TO CARE.
            </h2>
            <p
              className="font-sans text-sm text-muted-foreground leading-relaxed tracking-wide mb-6"
              contentEditable={adminMode}
              suppressContentEditableWarning
            >
              Artemis Cast Stone products are designed with the environment in
              mind. Our manufacturing process uses a minimum 85% recycled
              aggregate content, sourced exclusively from post-industrial and
              post-consumer waste streams.
            </p>
            <p
              className="font-sans text-sm text-muted-foreground leading-relaxed tracking-wide mb-8"
              contentEditable={adminMode}
              suppressContentEditableWarning
            >
              Our Wetherill Park facility operates on 100% renewable
              electricity, and we maintain a closed-loop water recycling system
              that returns 95% of process water back into production. Every
              offcut and damaged piece is reprocessed as aggregate for future
              batches.
            </p>

            <a
              href="#contact"
              data-ocid="sustainability.primary_button"
              className="font-sans text-[11px] tracking-[0.3em] uppercase border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300 inline-block"
            >
              OUR SUSTAINABILITY REPORT
            </a>
          </div>

          {/* Right: Image + Stats */}
          <div className="flex flex-col gap-px">
            <div className="relative overflow-hidden h-56">
              <img
                src="/assets/generated/sustainability-materials.dim_1200x700.jpg"
                alt="Natural raw materials for sustainable cast stone"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/60" />
            </div>
            <div className="grid grid-cols-2 gap-px bg-border">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  data-ocid={`sustainability.item.${i + 1}`}
                  className="bg-card p-8 flex flex-col justify-center"
                >
                  <div
                    className="font-serif text-[clamp(2rem,4vw,3rem)] text-primary leading-none mb-2"
                    contentEditable={adminMode}
                    suppressContentEditableWarning
                  >
                    {stat.value}
                  </div>
                  <p
                    className="font-sans text-xs text-muted-foreground tracking-wide leading-relaxed"
                    contentEditable={adminMode}
                    suppressContentEditableWarning
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
