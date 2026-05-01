/**
 * Coordonnées & informations stables du site.
 * Source unique de vérité — modifier ici se propage partout.
 */
export const SITE = {
  name: "K&C Services",
  url: "https://kcservices.cm",
  city: "Yaoundé, Cameroun",
  email: "contact@kc-services-it.com",
  phoneDisplay: "+237 679 221 801",
  phoneE164: "+237679221801",
  whatsappNumber: "237679221801",
  whatsappDefaultMessage:
    "Bonjour K&C Services, je souhaite échanger sur un projet.",
  hours: {
    week: "Lundi — Vendredi · 8h30 — 18h00",
    saturday: "Samedi · 9h00 — 13h00",
  },
  socials: {
    facebook: "https://www.facebook.com/kcservices",
    instagram: "https://www.instagram.com/kcservices",
    linkedin: "https://www.linkedin.com/company/kcservices",
  },
} as const;

export const whatsappLink = (message = SITE.whatsappDefaultMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
