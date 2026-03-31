import { useState } from "react";

const states = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"];
const projectTypes = ["Residential", "Commercial", "Landscape", "Other"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    state: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update =
    (field: string) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <section id="contact" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary uppercase">
              GET IN TOUCH
            </span>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-wide uppercase text-foreground mt-4 mb-10">
              LET'S BUILD
              <br />
              SOMETHING
              <br />
              REMARKABLE
            </h2>
            <div className="space-y-8">
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  ADDRESS
                </p>
                <p className="font-sans text-sm text-foreground leading-relaxed">
                  12 Innovation Drive
                  <br />
                  Wetherill Park NSW 2164
                </p>
              </div>
              <div className="w-full h-px bg-border" />
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  PHONE
                </p>
                <a
                  href="tel:0297258899"
                  className="font-sans text-sm text-foreground hover:text-primary transition-colors"
                >
                  (02) 9725 8899
                </a>
              </div>
              <div className="w-full h-px bg-border" />
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  EMAIL
                </p>
                <a
                  href="mailto:enquiries@artemiscaststone.com.au"
                  className="font-sans text-sm text-foreground hover:text-primary transition-colors"
                >
                  enquiries@artemiscaststone.com.au
                </a>
              </div>
              <div className="w-full h-px bg-border" />
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  SHOWROOM HOURS
                </p>
                <p className="font-sans text-sm text-foreground">
                  Monday – Friday: 8:00am – 5:00pm
                </p>
                <p className="font-sans text-sm text-foreground">
                  Saturday: 9:00am – 1:00pm
                </p>
              </div>
            </div>
          </div>

          <div>
            {submitted ? (
              <div
                data-ocid="contact.success_state"
                className="h-full flex flex-col items-center justify-center text-center py-20 border border-primary/20"
              >
                <div className="w-16 h-16 rounded-full border border-primary flex items-center justify-center mb-6">
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-primary"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl uppercase tracking-wide text-foreground mb-4">
                  THANK YOU
                </h3>
                <p className="font-sans text-sm text-muted-foreground tracking-wide max-w-sm">
                  We'll be in touch within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      company: "",
                      email: "",
                      phone: "",
                      state: "",
                      projectType: "",
                      message: "",
                    });
                  }}
                  className="mt-8 font-sans text-[10px] tracking-[0.3em] uppercase text-primary border border-primary/40 px-6 py-3 hover:border-primary transition-colors"
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-ocid="contact.modal"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="cf-name"
                      className="block font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="cf-name"
                      data-ocid="contact.input"
                      type="text"
                      required
                      value={form.name}
                      onChange={update("name")}
                      className="w-full bg-card border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cf-company"
                      className="block font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    >
                      Company
                    </label>
                    <input
                      id="cf-company"
                      data-ocid="contact.input"
                      type="text"
                      value={form.company}
                      onChange={update("company")}
                      className="w-full bg-card border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="cf-email"
                      className="block font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="cf-email"
                      data-ocid="contact.input"
                      type="email"
                      required
                      value={form.email}
                      onChange={update("email")}
                      className="w-full bg-card border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cf-phone"
                      className="block font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    >
                      Phone
                    </label>
                    <input
                      id="cf-phone"
                      data-ocid="contact.input"
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      className="w-full bg-card border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors"
                      placeholder="(02) XXXX XXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="cf-state"
                      className="block font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    >
                      State
                    </label>
                    <select
                      id="cf-state"
                      data-ocid="contact.select"
                      value={form.state}
                      onChange={update("state")}
                      className="w-full bg-card border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Select state</option>
                      {states.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="cf-type"
                      className="block font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="cf-type"
                      data-ocid="contact.select"
                      value={form.projectType}
                      onChange={update("projectType")}
                      className="w-full bg-card border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Select type</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cf-message"
                    className="block font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="cf-message"
                    data-ocid="contact.textarea"
                    required
                    rows={5}
                    value={form.message}
                    onChange={update("message")}
                    className="w-full bg-card border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  data-ocid="contact.submit_button"
                  className="w-full font-sans text-[11px] tracking-[0.3em] uppercase bg-primary text-primary-foreground py-4 hover:bg-primary/80 transition-colors duration-300"
                >
                  SEND ENQUIRY
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
