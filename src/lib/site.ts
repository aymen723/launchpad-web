// Coordonnées de l'agence — à remplacer par les vraies informations.
export const site = {
  name: "Click&Craft",
  // Numéro WhatsApp au format international sans "+" ni espaces (ex : 213XXXXXXXXX)
  whatsapp: "213000000000",
  email: "contact@clickandcraft.dz",
  instagram: "https://instagram.com/clickandcraft",
  city: "Algérie",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
