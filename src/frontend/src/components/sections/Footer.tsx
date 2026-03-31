const links = {
  EXPLORE: [
    { label: "Home", href: "#hero" },
    { label: "Planters", href: "#planters" },
    { label: "Facades", href: "#facades" },
    { label: "Elements", href: "#elements" },
    { label: "Technical Data", href: "#technical" },
  ],
  COMPANY: [
    { label: "About", href: "#about" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Process", href: "#process" },
    { label: "News", href: "#contact" },
  ],
  RESOURCES: [
    { label: "Catalogues", href: "#catalogues" },
    { label: "Spec Sheets", href: "#technical" },
    { label: "Installation Guide", href: "#technical" },
    { label: "Care & Maintenance", href: "#technical" },
  ],
};

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/artemiscaststone",
    paths: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/artemiscaststone",
    paths: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com.au/artemiscaststone",
    paths: (
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.82.18-.76 1.23-5.22 1.23-5.22s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.25-.87 3.5-.25 1.05.52 1.9 1.55 1.9 1.86 0 3.11-2.4 3.11-5.24 0-2.16-1.47-3.77-4.11-3.77-2.99 0-4.86 2.24-4.86 4.74 0 .86.25 1.46.63 1.93.18.22.2.31.14.56-.04.19-.15.64-.19.81-.06.25-.25.34-.46.25-1.35-.55-1.98-2.04-1.98-3.71 0-2.75 2.33-6.07 6.95-6.07 3.72 0 6.19 2.71 6.19 5.62 0 3.85-2.13 6.73-5.25 6.73-1.05 0-2.04-.57-2.38-1.22l-.65 2.52c-.23.89-.86 2-1.3 2.68.98.3 2.01.46 3.08.46 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[#0D0B09] border-t border-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="font-serif text-3xl tracking-[0.15em] text-foreground block">
                ARTEMIS
              </span>
              <span className="font-sans text-[9px] tracking-[0.35em] text-muted-foreground uppercase">
                CAST STONE
              </span>
            </div>
            <p className="font-sans text-xs text-muted-foreground leading-relaxed tracking-wide max-w-xs mb-8">
              Australia's premier manufacturer of architectural cast stone
              products. Crafting enduring beauty since 1999.
            </p>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.link"
                  aria-label={social.label}
                  className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200"
                >
                  <span className="sr-only">{social.label}</span>
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    {social.paths}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-foreground mb-6">
                {heading}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      data-ocid="footer.link"
                      className="font-sans text-xs text-muted-foreground hover:text-primary transition-colors tracking-wide"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="w-full h-px bg-border mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
              ADDRESS
            </p>
            <p className="font-sans text-xs text-foreground">
              12 Innovation Drive, Wetherill Park NSW 2164
            </p>
          </div>
          <div>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
              PHONE
            </p>
            <a
              href="tel:0297258899"
              className="font-sans text-xs text-foreground hover:text-primary transition-colors"
            >
              (02) 9725 8899
            </a>
          </div>
          <div>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
              EMAIL
            </p>
            <a
              href="mailto:enquiries@artemiscaststone.com.au"
              className="font-sans text-xs text-foreground hover:text-primary transition-colors"
            >
              enquiries@artemiscaststone.com.au
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="font-sans text-[10px] text-muted-foreground tracking-wide">
            © {year} Artemis Cast Stone. All rights reserved.
          </p>
          <a
            href={utmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[10px] text-muted-foreground hover:text-primary transition-colors tracking-wide"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
