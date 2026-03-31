import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props {
  adminMode: boolean;
}

const specs = [
  {
    property: "Compressive Strength",
    value: "40 MPa (min)",
    standard: "AS 1012.9",
  },
  { property: "Water Absorption", value: "< 6%", standard: "AS 1012.21" },
  { property: "Density", value: "2100 kg/m³", standard: "AS 1012.12" },
  {
    property: "Weather Resistance",
    value: "AS3600 compliant",
    standard: "AS 3600",
  },
  { property: "Fire Rating", value: "Non-combustible", standard: "AS 1530.1" },
  {
    property: "UV Stability",
    value: "UV stable pigments",
    standard: "AS/NZS 4456.6",
  },
  {
    property: "Frost Resistance",
    value: "All Australian climates",
    standard: "AS 4456.20",
  },
];

const comparison = [
  {
    feature: "Strength (MPa)",
    artemis: "40+",
    natural: "20–35",
    concrete: "25–32",
  },
  {
    feature: "Water Absorption",
    artemis: "< 6%",
    natural: "3–15%",
    concrete: "5–12%",
  },
  {
    feature: "UV Stability",
    artemis: "Excellent",
    natural: "Variable",
    concrete: "Fair",
  },
  {
    feature: "Custom Shapes",
    artemis: "✓ Full",
    natural: "✗ Limited",
    concrete: "✓ Limited",
  },
  {
    feature: "Colour Range",
    artemis: "15+ standard",
    natural: "Natural only",
    concrete: "6–8",
  },
  {
    feature: "Weight",
    artemis: "Moderate",
    natural: "Heavy",
    concrete: "Heavy",
  },
  {
    feature: "Lifespan",
    artemis: "50+ years",
    natural: "50+ years",
    concrete: "30–40 years",
  },
  {
    feature: "Environmental",
    artemis: "85% recycled",
    natural: "Quarried",
    concrete: "High carbon",
  },
];

export default function TechnicalData({ adminMode }: Props) {
  return (
    <section id="technical" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
            ENGINEERING
          </span>
          <h2
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4"
            contentEditable={adminMode}
            suppressContentEditableWarning
          >
            TECHNICAL
            <br />
            DATA
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="font-sans text-xs tracking-[0.35em] uppercase text-muted-foreground mb-6">
              PRODUCT SPECIFICATIONS
            </h3>
            <div className="border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground py-4">
                      Property
                    </TableHead>
                    <TableHead className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground py-4">
                      Value
                    </TableHead>
                    <TableHead className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground py-4">
                      Standard
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {specs.map((spec, i) => (
                    <TableRow
                      key={spec.property}
                      className={`border-border ${i % 2 === 0 ? "bg-card/40" : ""}`}
                    >
                      <TableCell className="font-sans text-xs text-foreground py-3.5">
                        {spec.property}
                      </TableCell>
                      <TableCell className="font-sans text-xs text-primary font-medium py-3.5">
                        {spec.value}
                      </TableCell>
                      <TableCell className="font-sans text-xs text-muted-foreground py-3.5">
                        {spec.standard}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="mt-4 font-sans text-[10px] text-muted-foreground tracking-wide">
              Tested to: ASTM C1364 &amp; AS 3600. Full test reports available
              upon request.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs tracking-[0.35em] uppercase text-muted-foreground mb-6">
              MATERIAL COMPARISON
            </h3>
            <div className="border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground py-4">
                      Feature
                    </TableHead>
                    <TableHead className="font-sans text-[10px] tracking-[0.2em] uppercase text-primary py-4">
                      Artemis
                    </TableHead>
                    <TableHead className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground py-4">
                      Natural Stone
                    </TableHead>
                    <TableHead className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground py-4">
                      Concrete
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparison.map((row, i) => (
                    <TableRow
                      key={row.feature}
                      className={`border-border ${i % 2 === 0 ? "bg-card/40" : ""}`}
                    >
                      <TableCell className="font-sans text-xs text-foreground py-3.5">
                        {row.feature}
                      </TableCell>
                      <TableCell className="font-sans text-xs text-primary font-medium py-3.5">
                        {row.artemis}
                      </TableCell>
                      <TableCell className="font-sans text-xs text-muted-foreground py-3.5">
                        {row.natural}
                      </TableCell>
                      <TableCell className="font-sans text-xs text-muted-foreground py-3.5">
                        {row.concrete}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-8">
              <button
                type="button"
                data-ocid="technical.primary_button"
                onClick={() =>
                  alert("Specification sheet download will be available soon.")
                }
                className="font-sans text-[11px] tracking-[0.3em] uppercase border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300 w-full"
              >
                DOWNLOAD SPECIFICATION SHEET
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
