"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", business: "", page: "", need: "Plus de ventes" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Bonjour Click&Craft, je souhaite un audit gratuit.\n` +
      `Nom : ${form.name}\nEntreprise : ${form.business}\n` +
      (form.page ? `Page / site : ${form.page}\n` : "") +
      `Besoin principal : ${form.need}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  const input =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold";

  return (
    <form onSubmit={submit} className="space-y-3 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-white/60">Votre nom</span>
          <input required className={input} placeholder="Amina" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-white/60">Entreprise</span>
          <input required className={input} placeholder="Lina Boutique" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-white/60">Lien de votre page Instagram ou site</span>
        <input className={input} placeholder="instagram.com/votre-page" value={form.page} onChange={(e) => setForm({ ...form, page: e.target.value })} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-white/60">Votre besoin principal</span>
        <select className={input} value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })}>
          {["Plus de ventes", "Répondre plus vite aux messages", "Réduire les retours de commandes", "Meilleur contenu (photo / vidéo)", "Site web ou e-commerce", "Logiciel sur mesure"].map((o) => (
            <option key={o} className="text-ink">{o}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-white">
        Recevoir mon audit gratuit sur WhatsApp
      </button>
      <p className="text-center text-xs text-white/40">Réponse sous 24 h · Sans engagement</p>
    </form>
  );
}
