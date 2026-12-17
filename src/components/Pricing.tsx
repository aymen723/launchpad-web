"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";

type Plan = {
  tag: string;
  name: string;
  price: string;
  per: string;
  features: string[];
  auto?: string[];
  featured?: boolean;
};

const marketing: Plan[] = [
  {
    tag: "Starter",
    name: "Présence digitale",
    price: "45 000 DA",
    per: "/ mois",
    features: ["8 publications", "4 Reels", "12 stories", "Calendrier éditorial", "Gestion de la page"],
    auto: ["Réponses automatiques aux questions fréquentes"],
  },
  {
    tag: "Business",
    name: "Développement",
    price: "75 000 DA",
    per: "/ mois",
    features: ["12 publications", "6 Reels", "Stories régulières", "Shooting mensuel", "Gestion des campagnes publicitaires", "Rapport mensuel"],
    auto: ["Chatbot IA qui répond et prend les commandes"],
    featured: true,
  },
  {
    tag: "Premium",
    name: "Performance",
    price: "120 000 DA",
    per: "/ mois",
    features: ["16 publications", "8 Reels", "Shooting photo et vidéo", "Stratégie marketing", "Gestion publicitaire", "Rapport de performance"],
    auto: ["Chatbot IA + confirmation automatique des commandes", "Tableau de bord ventes et prospects"],
  },
];

const automation: Plan[] = [
  {
    tag: "Réponse",
    name: "Chatbot IA",
    price: "60 000 DA",
    per: "+ 12 000 DA / mois",
    features: ["Instagram, Messenger, WhatsApp", "Darija, français, arabe", "Prix, stock, livraison, commandes", "Transfert vers un humain si besoin"],
  },
  {
    tag: "Commandes",
    name: "E-commerce automatisé",
    price: "120 000 DA",
    per: "+ 20 000 DA / mois",
    features: ["Chatbot IA inclus", "Confirmation WhatsApp / SMS", "Envoi automatique au livreur", "Suivi des retours", "Tableau de bord des ventes"],
    featured: true,
  },
  {
    tag: "Sur mesure",
    name: "Logiciel de gestion",
    price: "Sur devis",
    per: "à partir de 200 000 DA",
    features: ["Diagnostic gratuit", "CRM, stock, planning, facturation", "Formation de votre équipe", "Maintenance mensuelle"],
  },
];

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`mt-0.5 h-4 w-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Pricing() {
  const [tab, setTab] = useState<"marketing" | "automation">("marketing");
  const plans = tab === "marketing" ? marketing : automation;

  return (
    <div>
      <div className="mx-auto mb-10 flex w-fit rounded-full border border-line bg-white p-1" role="tablist">
        {([
          ["marketing", "Packs marketing"],
          ["automation", "Automatisation seule"],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition sm:px-5 ${
              tab === key ? "bg-ink text-white" : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative flex flex-col rounded-3xl p-7 ${
              p.featured ? "bg-ink text-white shadow-xl md:-translate-y-2" : "border border-line bg-white"
            }`}
          >
            {p.featured && (
              <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
                Le plus choisi
              </span>
            )}
            <div className={`text-xs font-semibold uppercase tracking-wider ${p.featured ? "text-gold" : "text-gold-deep"}`}>{p.tag}</div>
            <div className="mt-1 text-lg font-semibold">{p.name}</div>
            <div className="mt-4 text-4xl font-bold tracking-tight">{p.price}</div>
            <div className={`mt-1 text-sm ${p.featured ? "text-white/60" : "text-muted"}`}>{p.per}</div>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className={p.featured ? "text-gold" : "text-gold-deep"} />
                  {f}
                </li>
              ))}
              {p.auto?.map((f) => (
                <li key={f} className={`flex gap-2.5 font-semibold ${p.featured ? "text-gold" : "text-gold-deep"}`}>
                  <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
                    <path d="M9 1L3 9h4l-1 6 6-8H8l1-6z" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(`Bonjour Click&Craft, je suis intéressé(e) par l'offre « ${p.name} ».`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-semibold transition ${
                p.featured ? "bg-gold text-ink hover:bg-white" : "bg-ink text-white hover:bg-gold-deep"
              }`}
            >
              Choisir cette offre
            </a>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted">
        Budget publicitaire non inclus · Engagement minimum 3 mois sur les packs mensuels · Prix hors taxes
      </p>
    </div>
  );
}
