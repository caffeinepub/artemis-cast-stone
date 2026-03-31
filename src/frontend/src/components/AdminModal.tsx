import { useState } from "react";

interface Props {
  onSuccess: () => void;
  onClose: () => void;
}

export default function AdminModal({ onSuccess, onClose }: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "artemis2024") {
      onSuccess();
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  return (
    <dialog
      open
      aria-label="Admin login"
      className="fixed inset-0 z-[300] w-full h-full bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 m-0 max-w-none max-h-none border-0"
      style={{ background: "rgba(0,0,0,0.8)" }}
    >
      <div
        data-ocid="admin.dialog"
        className="relative bg-card border border-border w-full max-w-md p-8 z-10"
      >
        <h2 className="font-serif text-2xl text-foreground mb-2 tracking-wide">
          ADMIN ACCESS
        </h2>
        <p className="text-muted-foreground text-sm font-sans mb-6 tracking-wide">
          Enter the admin password to enable edit mode.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-sans tracking-widest uppercase text-muted-foreground mb-2"
            >
              Password
            </label>
            <input
              id="admin-password"
              data-ocid="admin.input"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="w-full bg-muted border border-border text-foreground px-4 py-3 text-sm font-sans focus:outline-none focus:border-primary"
              placeholder="Enter password"
            />
          </div>

          {error && (
            <p
              data-ocid="admin.error_state"
              className="text-red-400 text-sm font-sans"
            >
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              data-ocid="admin.submit_button"
              type="submit"
              className="flex-1 bg-primary/90 hover:bg-primary text-primary-foreground py-3 text-xs font-sans tracking-widest uppercase transition-colors"
            >
              ENTER
            </button>
            <button
              data-ocid="admin.cancel_button"
              type="button"
              onClick={onClose}
              className="flex-1 border border-border text-muted-foreground hover:text-foreground py-3 text-xs font-sans tracking-widest uppercase transition-colors"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
