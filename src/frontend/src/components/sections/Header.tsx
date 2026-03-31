import { useState } from "react";

interface Props {
  adminMode: boolean;
}

const navLinks = [
  {
    label: "COLLECTIONS",
    href: "#planters",
    sub: ["PLANTERS", "FACADES", "ELEMENTS"],
  },
  { label: "TECHNICAL DATA", href: "#technical" },
  { label: "SUSTAINABILITY", href: "#sustainability" },
  { label: "SHOWROOM", href: "#contact" },
  { label: "CONTACT", href: "#contact" },
];

export default function Header({ adminMode }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  const topOffset = adminMode ? "top-8" : "top-0";

  return (
    <header
      data-ocid="nav.panel"
      className={`fixed left-0 right-0 z-[100] ${topOffset} bg-[#141210]/95 backdrop-blur-md border-b border-border`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="#hero"
          data-ocid="nav.link"
          className="flex flex-col leading-none group"
        >
          <span className="font-serif text-2xl tracking-[0.15em] text-foreground group-hover:text-primary transition-colors">
            ARTEMIS
          </span>
          <span className="font-sans text-[9px] tracking-[0.35em] text-muted-foreground uppercase">
            CAST STONE
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.sub ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setCollectionsOpen(true)}
                onMouseLeave={() => setCollectionsOpen(false)}
              >
                <a
                  href={link.href}
                  data-ocid="nav.link"
                  className="font-sans text-[11px] tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                >
                  {link.label}
                  <svg
                    aria-hidden="true"
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 1l4 4 4-4" />
                  </svg>
                </a>
                {collectionsOpen && (
                  <div className="absolute top-full left-0 bg-[#1A1714] border border-border pt-2 pb-1 min-w-[140px] shadow-xl">
                    {link.sub.map((s) => (
                      <a
                        key={s}
                        href={`#${s.toLowerCase()}`}
                        data-ocid="nav.link"
                        className="block px-4 py-2 font-sans text-[10px] tracking-[0.2em] text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="font-sans text-[11px] tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <button
          type="button"
          data-ocid="nav.toggle"
          className="lg:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {mobileOpen ? (
              <>
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </>
            ) : (
              <>
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#141210] border-t border-border px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <div key={link.label}>
              <a
                href={link.href}
                data-ocid="nav.link"
                className="block font-sans text-[11px] tracking-[0.2em] text-muted-foreground hover:text-foreground py-2 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
              {link.sub && (
                <div className="pl-4 space-y-2 mt-1">
                  {link.sub.map((s) => (
                    <a
                      key={s}
                      href={`#${s.toLowerCase()}`}
                      data-ocid="nav.link"
                      className="block font-sans text-[10px] tracking-[0.2em] text-muted-foreground/60 hover:text-muted-foreground py-1 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {s}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
