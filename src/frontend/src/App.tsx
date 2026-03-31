import { useState } from "react";
import AdminModal from "./components/AdminModal";
import About from "./components/sections/About";
import Catalogues from "./components/sections/Catalogues";
import ClientStudios from "./components/sections/ClientStudios";
import ColoursTextures from "./components/sections/ColoursTextures";
import ContactForm from "./components/sections/ContactForm";
import Facades from "./components/sections/Facades";
import Footer from "./components/sections/Footer";
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import Planters from "./components/sections/Planters";
import Process from "./components/sections/Process";
import Sustainability from "./components/sections/Sustainability";
import TechnicalData from "./components/sections/TechnicalData";

export default function App() {
  const [adminMode, setAdminMode] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {adminMode && (
        <div
          data-ocid="admin.panel"
          className="fixed top-0 left-0 right-0 z-[200] bg-amber-700 text-white text-sm px-4 py-2.5 flex items-center justify-between"
        >
          <span className="font-sans font-medium tracking-widest uppercase text-xs">
            ⚙ ADMIN EDIT MODE — Click any text to edit. Click images to replace.
          </span>
          <button
            type="button"
            data-ocid="admin.close_button"
            onClick={() => setAdminMode(false)}
            className="uppercase text-xs font-sans tracking-widest border border-white/50 px-3 py-1 hover:bg-white/20 transition-colors"
          >
            EXIT ADMIN
          </button>
        </div>
      )}

      <Header adminMode={adminMode} />
      <main>
        <Hero adminMode={adminMode} />
        <About adminMode={adminMode} />
        <Planters adminMode={adminMode} />
        <ColoursTextures adminMode={adminMode} />
        <Facades adminMode={adminMode} />
        <TechnicalData adminMode={adminMode} />
        <Process adminMode={adminMode} />
        <Sustainability adminMode={adminMode} />
        <ClientStudios />
        <Catalogues adminMode={adminMode} />
        <ContactForm />
      </main>
      <Footer />

      {/* Admin toggle button */}
      <button
        type="button"
        data-ocid="admin.open_modal_button"
        onClick={() => {
          if (adminMode) {
            setAdminMode(false);
          } else {
            setShowAdminModal(true);
          }
        }}
        aria-label={adminMode ? "Exit Admin Mode" : "Admin Login"}
        className="fixed bottom-6 right-6 z-[150] w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all shadow-lg"
      >
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
          {!adminMode && <path d="M11 8v6M8 11h6" />}
        </svg>
      </button>

      {showAdminModal && (
        <AdminModal
          onSuccess={() => {
            setAdminMode(true);
            setShowAdminModal(false);
          }}
          onClose={() => setShowAdminModal(false)}
        />
      )}
    </div>
  );
}
