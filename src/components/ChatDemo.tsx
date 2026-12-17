"use client";

import { useEffect, useState } from "react";

type Msg = { from: "client" | "bot" | "system"; text: string };

const SCRIPT: Msg[] = [
  { from: "client", text: "Salam, c'est combien la robe noire ?" },
  { from: "bot", text: "Salam ! La robe noire est à 4 500 DA. Tailles disponibles : S, M, L. Quelle taille vous faut-il ?" },
  { from: "client", text: "M, livraison à Oran possible ?" },
  { from: "bot", text: "Oui ! Livraison à Oran en 48 h, 500 DA à domicile. Je vous la réserve ? Envoyez votre nom et numéro." },
  { from: "client", text: "Amina, 0550 12 34 56" },
  { from: "system", text: "Commande #1284 créée · confirmation WhatsApp envoyée" },
];

export default function ChatDemo() {
  const [count, setCount] = useState(1);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (count >= SCRIPT.length) {
      const reset = setTimeout(() => setCount(1), 4500);
      return () => clearTimeout(reset);
    }
    const next = SCRIPT[count];
    const isBot = next.from !== "client";
    setTyping(isBot && next.from === "bot");
    const t = setTimeout(() => {
      setTyping(false);
      setCount((c) => c + 1);
    }, isBot ? 1500 : 1800);
    return () => clearTimeout(t);
  }, [count]);

  const shown = SCRIPT.slice(0, count);

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div className="absolute -inset-6 rounded-[44px] bg-gold-deep/30 blur-3xl" aria-hidden />
      <div className="relative rounded-[36px] border border-white/10 bg-ink-2 p-3 shadow-2xl">
        <div className="rounded-[28px] bg-[#121110] overflow-hidden">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink text-sm font-bold">LB</div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">Lina Boutique</div>
              <div className="text-[11px] text-gold">Assistant Click&amp;Craft · répond en 5 s</div>
            </div>
          </div>
          <div className="flex h-[360px] flex-col justify-end gap-2 px-3 py-4">
            {shown.map((m, i) =>
              m.from === "system" ? (
                <div key={i} className="msg-in mx-auto mt-1 rounded-full bg-gold/15 px-3 py-1.5 text-[11px] font-medium text-gold">
                  ✓ {m.text}
                </div>
              ) : (
                <div
                  key={i}
                  className={`msg-in max-w-[82%] rounded-2xl px-3 py-2 text-[13px] leading-snug ${
                    m.from === "client"
                      ? "self-end rounded-br-md bg-gold-deep text-white"
                      : "self-start rounded-bl-md bg-white/10 text-white/90"
                  }`}
                >
                  {m.text}
                </div>
              )
            )}
            {typing && (
              <div className="typing self-start rounded-2xl rounded-bl-md bg-white/10 px-3 py-2.5 text-white/80">
                <span className="mx-0.5 inline-block h-1.5 w-1.5 rounded-full bg-white" />
                <span className="mx-0.5 inline-block h-1.5 w-1.5 rounded-full bg-white" />
                <span className="mx-0.5 inline-block h-1.5 w-1.5 rounded-full bg-white" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
