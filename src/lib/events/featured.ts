// Événement mis en avant en haut de l'accueil (français seulement). Contenu statique : la page d'accueil ne lit pas la base.
// Par défaut : `null`, donc aucun bandeau.
//
// Pour mettre un événement en avant :
//   1. publier l'événement depuis /admin/evenements ;
//   2. remplacer `null` ci-dessous par un objet `FeaturedEvent` renseigné (exemple en bas de ce commentaire) ;
//   3. retirer le bandeau en remettant `null`. Il disparaît seul après `endsAt` (au prochain build).
//
// export const featuredEvent: FeaturedEvent | null = {
//   slug: "<slug de l'événement publié>",
//   title: "<titre>",
//   tagline: "<accroche>",
//   startsAt: "<date ISO UTC>",
//   endsAt: "<date ISO UTC>",
//   dateText: "<date et heure lisibles>",
//   placeText: "<lieu, ou « En ligne »>",
//   poster: "/images/events/<affiche>.webp", // facultatif, avec posterWidth, posterHeight et posterAlt
// };

export type FeaturedEvent = {
  slug: string;
  title: string;
  tagline: string;
  startsAt: string; // ISO UTC
  endsAt: string; // ISO UTC
  /** Date et horaires tels qu'affichés (ex. « Jeudi 14 janvier 2027 · 9h00 – 10h00 ») */
  dateText: string;
  /** Lieu tel qu'affiché (ex. « En ligne ») */
  placeText: string;
  /** Affiche facultative */
  poster?: string;
  posterWidth?: number;
  posterHeight?: number;
  posterAlt?: string;
};

export const featuredEvent: FeaturedEvent | null = null;
