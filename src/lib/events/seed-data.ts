// Événement d'exemple : « Démonstration DocuPro en ligne ». Contenu neutre, à adapter avant toute publication.
// Inséré par `scripts/seed-events.ts` ou par le bouton de l'administration (idempotent, clé : slug).
// Créé en brouillon : la publication reste un acte explicite de l'administrateur. Aucun événement n'est publié par défaut.
// Les dates, la capacité et les créneaux du programme sont des VALEURS D'EXEMPLE (date fictive à venir) : à remplacer
// depuis l'administration avant de publier.

import type { EventInput } from "./service.ts";

export const DEMO_SLUG = "demonstration-docupro-en-ligne";

export const demoEvent: EventInput = {
  slug: DEMO_SLUG,
  title: "Démonstration DocuPro en ligne",
  theme: "Archives et courrier : découvrez Docu-Archives et Docu-Courriers lors d'une démonstration en ligne.",
  tagline: "Une présentation en ligne des deux modules de DocuPro, avec temps de questions.",
  description: [
    "Cette démonstration en ligne présente DocuPro, la plateforme de gestion électronique de documents et de système d'archivage électronique éditée par Alliance Consultants.",
    "Docu-Archives : acquisition et indexation de documents, recherche, export, durée d'utilité administrative, sort final et épuration, prêt et communication des documents.",
    "Docu-Courriers : bureau d'ordre, imputation, parapheur et suivi des échéances. Un temps d'échange permet de poser vos questions.",
  ].join("\n\n"),
  organizer: "Alliance Consultants", // identique à `legal.publisher` (src/lib/site.ts), recopié ici car site.ts n'est pas importable sans alias
  solution: "DocuPro",
  startsAt: "2027-01-14T09:00:00.000Z", // DATE FICTIVE d'exemple : 09h00 à Abidjan (UTC+0, sans heure d'été)
  endsAt: "2027-01-14T10:00:00.000Z",
  timezone: "Africa/Abidjan",
  venueName: "En ligne",
  venueCity: "", // événement en ligne : pas de ville
  venueDistrict: "",
  venueStatus: "provisional", // exemple : le lien de connexion sera envoyé par e-mail ; à passer en « confirmé » une fois les modalités arrêtées
  capacity: 40, // valeur d'exemple, à ajuster
  directSeats: 0,
  maxPerCompany: 2, // valeur d'exemple : une place par inscription ; au-delà, liste d'attente
  waitlistEnabled: true,
  showRemaining: false,
  feeLabel: "Sur inscription",
  publicationStatus: "draft",
  registrationStatus: "open",
  cancelled: false,
  image: "", // aucun visuel : à renseigner depuis l'administration
  audience: [
    "Services d'archives",
    "Responsables de la gestion documentaire",
    "Bureaux d'ordre et services courrier",
    "Directions et services métiers",
  ],
  topics: [
    "Docu-Archives : acquisition et indexation, recherche, export",
    "Durée d'utilité administrative, sort final, épuration, prêt et communication",
    "Docu-Courriers : bureau d'ordre, imputation, parapheur, échéances",
  ],
  program: [
    { time: "09h00 – 09h10", label: "Accueil et présentation de DocuPro" },
    { time: "09h10 – 09h30", label: "Docu-Archives" },
    { time: "09h30 – 09h45", label: "Docu-Courriers" },
    { time: "09h45 – 10h00", label: "Questions et échanges" },
  ],
  practicalInfo: "Événement en ligne, sur inscription, dans la limite des places disponibles. Les modalités de connexion sont communiquées par e-mail aux personnes inscrites.",
  promo: { visible: false, title: "", items: [], note: "" },
  retentionMonths: 24,
};
