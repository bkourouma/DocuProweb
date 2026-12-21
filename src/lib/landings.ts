/**
 * Pages thématiques de DocuPro (référencement). Contenu en français uniquement.
 * Règle éditoriale : on présente ce qui existe dans l'application ; aucun chiffre, prix, client, norme ni
 * date inventés. Les textes sont répartis en deux fichiers (landings-archives.ts et landings-courriers.ts),
 * assemblés ici avec la FAQ générale.
 */

import { frenchOnlyPaths } from "./french-only";
import { landingsArchives } from "./landings-archives";
import { landingsCourriers } from "./landings-courriers";

export type LandingItem = { title: string; text: string };
/** Tableau comparatif : la première colonne de chaque ligne sert d'en-tête de ligne. */
export type LandingTable = { caption: string; head: string[]; rows: string[][] };
/**
 * Dans les textes (intro, paragraphes, cartes, puces, cellules, note, réponses de FAQ), « [texte](/chemin) » devient
 * un lien interne dans la langue courante (voir src/components/inline-links.tsx).
 */
export type LandingSection = {
  title: string;
  intro?: string;
  /** Paragraphes de texte courant, avant les cartes. */
  paragraphs?: string[];
  items?: LandingItem[];
  bullets?: string[];
  table?: LandingTable;
  note?: string;
};
export type Landing = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: LandingSection[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const landings: Landing[] = [...landingsArchives, ...landingsCourriers];

export const landingBySlug = (slug: string) => landings.find((l) => l.slug === slug);

// Le sélecteur de langue doit connaître chaque page publiée en français seulement
for (const l of landings) {
  if (!frenchOnlyPaths.includes(`/${l.slug}`)) throw new Error(`Ajouter /${l.slug} dans src/lib/french-only.ts`);
}

/* ------------------------------------------------------------------ FAQ générale */

export const faqGroups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Général",
    items: [
      {
        q: "Qu'est-ce que DocuPro ?",
        a: "Une GED et un système d'archivage électronique (SAE) en ligne, avec deux domaines réunis dans une seule interface : Docu-Archives (numérisation, classement, recherche, conservation, prêt de documents) et Docu-Courriers (bureau d'ordre, imputation, parapheur, échéances). Voir le [logiciel GED et SAE](/logiciel-ged-sae).",
      },
      {
        q: "Qui peut utiliser DocuPro ?",
        a: "Toute organisation qui doit numériser, classer, retrouver et conserver ses documents, ou suivre son courrier : services d'archives, secrétariats généraux, bureaux d'ordre, directions. Chaque utilisateur voit les écrans et les documents que son rôle l'autorise à consulter.",
      },
      {
        q: "Quelle est la différence entre Docu-Archives et Docu-Courriers ?",
        a: "Docu-Archives gère le fonds documentaire : acquisition par lot, indexation, recherche, durée d'utilité administrative, prêt. Docu-Courriers gère le circuit du courrier arrivée et départ : enregistrement, imputation, suivi des échéances, décharge. Les deux partagent les comptes, les rôles et la recherche.",
      },
    ],
  },
  {
    title: "Tarifs et démonstration",
    items: [
      {
        q: "Combien coûte DocuPro ?",
        a: "Les conditions tarifaires sont présentées sur la page [Tarifs](/tarifs). Pour un cadrage adapté à votre volume et à vos besoins, écrivez-nous via la page [Contact](/contact).",
      },
      {
        q: "Comment voir l'application ?",
        a: "Demandez une présentation depuis la page [Contact](/contact) : nous la déroulons à partir de vos propres cas d'usage (numérisation, courrier, conservation).",
      },
    ],
  },
  {
    title: "Fonctionnalités",
    items: [
      {
        q: "Comment fonctionne la numérisation par lot avec intercalaires QR ?",
        a: "DocuPro génère des feuilles A4 à QR code que l'on glisse entre les documents papier comme repères. Après le scan, le lot de PDF est téléversé : l'écran d'acquisition travaille sans intercalaire, fusionne tous les PDF en un seul document, sans OCR ni découpage, puis le document est indexé manuellement et validé. Voir la [numérisation par lot et intercalaires QR](/numerisation-par-qr-intercalaires).",
      },
      {
        q: "Peut-on retrouver un document par son contenu ?",
        a: "Oui : la recherche porte sur le libellé, la référence et le texte OCR lorsqu'il existe, avec des filtres (type de document, dossier, plan de classement, type de fichier, dates). Les résultats s'exportent en Excel, CSV, PDF ou Word. Voir [OCR et recherche plein texte](/ocr-recherche-plein-texte).",
      },
      {
        q: "DocuPro gère-t-il la durée d'utilité administrative ?",
        a: "Oui : une règle de conservation se définit par type de document (durée d'utilité administrative, sort final, mode de destruction). Un écran liste les documents dont la durée est atteinte et permet de les déclarer épurés. L'épuration change l'état du document ; elle n'est pas la destruction physique. Voir la [DUA et le sort final](/duree-utilite-administrative-sort-final).",
      },
      {
        q: "Comment suit-on un courrier et ses échéances ?",
        a: "Le courrier est enregistré avec un numéro, imputé à un ou plusieurs acteurs, puis suivi avec ses échéances et des rappels automatiques jusqu'à la décharge. Voir la [gestion du courrier](/gestion-courrier-bureau-ordre) et l'[imputation](/imputation-echeances-courrier).",
      },
    ],
  },
  {
    title: "Utilisation et sécurité",
    items: [
      {
        q: "Faut-il installer un logiciel ?",
        a: "L'application s'utilise dans un navigateur. Seul le service de numérisation, facultatif, s'installe sur le poste de scan pour envoyer automatiquement les fichiers d'un dossier surveillé.",
      },
      {
        q: "Comment les accès sont-ils contrôlés ?",
        a: "Par rôle (les écrans accessibles), par type de document, par document et par niveau de confidentialité. L'intégrité d'un document peut être vérifiée et scellée, et les actions sont consignées dans un journal. Voir la [sécurité documentaire](/securite-documentaire-droits-acces).",
      },
    ],
  },
  {
    title: "Démarrage",
    items: [
      {
        q: "Comment reprendre mes documents existants ?",
        a: "Les documents déjà numérisés se téléversent par lot, avec leur type, leur dossier et leur plan de classement. Pour cadrer une reprise de fonds, voir la [migration d'une GED existante](/migration-ged-legacy) et écrivez-nous via la page [Contact](/contact).",
      },
    ],
  },
];
