import { useState } from "react";
import { links, contactForm } from "../data/content";

const FIELDS = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
];

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    // no Formspree ID yet → open the visitor's mail client pre-filled
    if (!contactForm.formspreeId) {
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(
        "Message from your portfolio"
      )}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${contactForm.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="win">
      <div className="win-bar">
        <span>send_message.exe</span>
        <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
      </div>
      <form onSubmit={handleSubmit} className="p-6 grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          {FIELDS.map((f) => (
            <label key={f.name} className="grid gap-1 text-sm text-gray-700 dark:text-gray-300">
              <span className="font-pixel text-xs text-pink-600 dark:text-pink-300">{f.label} *</span>
              <input
                name={f.name}
                type={f.type}
                required={f.required}
                autoComplete={f.name}
                className="rounded-lg border-2 border-pink-500/30 bg-white/60 dark:bg-black/30 px-3 py-2 focus:border-pink-500 outline-none transition"
              />
            </label>
          ))}
        </div>
        <label className="grid gap-1 text-sm text-gray-700 dark:text-gray-300">
          <span className="font-pixel text-xs text-pink-600 dark:text-pink-300">Message *</span>
          <textarea
            name="message"
            required
            rows={5}
            className="rounded-lg border-2 border-pink-500/30 bg-white/60 dark:bg-black/30 px-3 py-2 focus:border-pink-500 outline-none transition resize-y"
          />
        </label>
        <div className="flex items-center gap-4 flex-wrap">
          <button type="submit" className="retro-btn" disabled={status === "sending"}>
            {status === "sending" ? "sending…" : "✦ Send"}
          </button>
          <p role="status" className="text-sm">
            {status === "sent" && (
              <span className="text-green-600 dark:text-green-400">{contactForm.successMessage}</span>
            )}
            {status === "error" && (
              <span className="text-red-600 dark:text-red-400">
                {contactForm.errorMessage}{" "}
                <a className="retro-link" href={`mailto:${links.email}`}>{links.email}</a>
              </span>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
