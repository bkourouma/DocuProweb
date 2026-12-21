// Coordonnées et identité légale, centralisées ici (pied de page, contact, WhatsApp, mentions légales).

import { defaultLocale, type Locale } from "./i18n";

// Domaine du site : constante unique, à remplacer par le vrai domaine à la mise en ligne (docupro.example est un placeholder).
export const SITE_DOMAIN = "docupro.example";
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const APP_LOGIN_URL = `https://app.${SITE_DOMAIN}/login`;

// Mesure d'audience : Umami, hébergé par Alliance Consultants (sans cookie, sans adresse IP conservée). L'identifiant du site
// est public (il figure dans le HTML servi) ; `domains` limite le comptage au vrai site : ni le développement local ni un aperçu
// ne gonflent les chiffres.
export const analytics = {
  scriptUrl: "https://analytics.allianceconsultants.net/script.js",
  // Identifiant Umami du site : à fournir par NEXT_PUBLIC_UMAMI_WEBSITE_ID (vide = aucune mesure d'audience).
  websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "",
  domains: `${SITE_DOMAIN},www.${SITE_DOMAIN}`,
};

export const contact = {
  phone: "+225 01 01 51 01 36",
  phoneHref: "tel:+2250101510136",
  whatsapp: "https://wa.me/2250101510136",
  whatsappMessage: {
    fr: "Bonjour DocuPro, je souhaite en savoir plus sur votre solution de gestion documentaire et de courrier.",
    en: "Hello DocuPro, I would like to know more about your document and mail management solution.",
  } satisfies Record<Locale, string>,
  email: `support@${SITE_DOMAIN}`,
  city: "Abidjan, Côte d'Ivoire",
};

// Adresse postale de DocuPro (boîte postale). Pas de code postal : il n'est pas connu, ne jamais en inventer un.
export const postalAddress = {
  streetAddress: "23 BP 880 Abidjan 23",
  postOfficeBoxNumber: "23 BP 880",
  addressLocality: "Abidjan",
  addressCountry: "CI",
};
export const postalAddressLine = `${postalAddress.streetAddress}, Côte d'Ivoire`;

// Profils officiels de DocuPro (sameAs de l'entité DocuPro). Les profils d'Alliance ci-dessous restent ceux de l'éditeur.
// Aucun profil officiel connu pour l'instant : à renseigner quand ils existent.
export const docuproProfiles: string[] = [];

export const legal = {
  publisher: "Alliance Consultants",
  rccm: "CI-ABJ-2014-B-20956",
  taxId: "1438224 S", // numéro de compte contribuable (CC)
  publicationDirector: "Baba KOUROUMA",
  publisherSite: "https://allianceconsultants.net",
  // Même identité que sur allianceconsultants.net (site-settings et mentions légales) : un robot doit comprendre que l'éditeur
  // de DocuPro est la société qui publie ce site, connue sous deux noms. Ne changer ces valeurs qu'avec celles du site Alliance.
  publisherLegalName: "Alliance Computer Consultants", // raison sociale ; « Alliance Consultants » est le nom d'usage
  publisherFoundingYear: "2003",
  publisherEntityId: "https://allianceconsultants.net#organization",
  publisherProfiles: [
    "https://www.linkedin.com/company/alliance-consultants-rci/",
    "https://www.facebook.com/ACC225",
    "https://www.youtube.com/@Envol_IA",
    "https://x.com/acc_225",
  ],
  host: "Hostinger International Ltd.",
  hostAddress: "61 Lordou Vironos Street, 6023 Larnaca, Chypre",
  hostSite: "https://www.hostinger.com",
};

export function whatsappLink(locale: Locale = defaultLocale, message = contact.whatsappMessage[locale]) {
  return `${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
