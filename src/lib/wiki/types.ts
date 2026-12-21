// Modèle du wiki des fonctionnalités (/wiki), en français et en anglais.
// Source : documentation et code de l'application DocuPro (GED / SAE : Docu-Archives et Docu-Courriers), réécrits pour les
// visiteurs : ni route technique, ni nom de permission interne, ni détail de sécurité exploitable.
// Règle éditoriale : on ne décrit que ce que l'application fait. Aucun chiffre, aucune certification, aucune conformité
// affirmée. Ce qui est en cours de déploiement est signalé comme tel, jamais de date.
//
// Chaque domaine existe en deux fichiers de même structure : `<domaine>.fr.ts` et `<domaine>.en.ts`. Les adresses (slugs)
// sont identiques dans les deux langues ; seuls les textes changent. Le test tests/unit/wiki-links.test.ts vérifie la parité.

/** Modules de l'application dont le wiki décrit les fonctionnalités. */
export type WikiModuleId =
  | "docu-archives" // numérisation, indexation, recherche, cycle de vie, prêt
  | "docu-courriers" // bureau d'ordre, imputation, parapheur, suivi
  | "docu-ged" // espaces, éditeur, versions, connecteurs, IA, gouvernance
  | "docu-flow" // workflows et agents
  | "socle"; // transverse : utilisateurs, rôles, sécurité, notifications, administration

/** « disponible » : fonction établie de l'application. « deploiement » : présente dans l'application, sa disponibilité
 *  pour une organisation se confirme en démonstration. « developpement » : en cours de développement, sans date. */
export type WikiStatus = "disponible" | "deploiement" | "developpement";

/** Profils d'usage : qui utilise la fonction dans la configuration de départ (les rôles se réattribuent librement). */
export type WikiProfile =
  | "administrateur" // administrateur de l'organisation
  | "archiviste" // responsable des archives (niveau de permission « Archivistique »)
  | "utilisateur" // tout utilisateur dont le rôle ouvre l'écran
  | "bureau-ordre" // agent qui enregistre le courrier
  | "destinataire" // destinataire d'un courrier ou d'une imputation
  | "direction" // validation de la direction ou de la direction générale
  | "agent-numerisation" // poste de numérisation / agent de scan
  | "operateur-plateforme"; // exploitant de la plateforme (gestion des organisations clientes)

export type WikiAction = {
  /** Verbe à l'infinitif, sans jargon : « Générer des intercalaires ». Sert aussi d'ancre : unique dans la fiche. */
  title: string;
  /** À quoi sert l'action, en une ou deux phrases. */
  goal: string;
  /** « Ce que vous renseignez », en langage courant. */
  input?: string;
  /** « Ce que vous obtenez ». */
  output?: string;
  /** « Avant de commencer » : ce qui doit exister d'abord. */
  prereq?: string;
  /** Seulement si différent des profils de la fonctionnalité. */
  profiles?: WikiProfile[];
  /** Seulement si différent du statut de la fonctionnalité. */
  status?: WikiStatus;
};

export type WikiFaq = { q: string; a: string };

/** Un paragraphe (chaîne) ou une liste à puces (tableau de chaînes). Les liens internes s'écrivent « [texte](/chemin) ». */
export type WikiBlock = string | string[];

/** Section éditoriale (titre H2 et texte), affichée avant « Ce que vous pouvez faire ». */
export type WikiSection = { title: string; body: WikiBlock[] };

export type WikiFeature = {
  /** Segment d'URL, en minuscules sans accents : « generer-des-intercalaires ». Identique en FR et en EN. */
  slug: string;
  /** Titre court : menus, fil d'Ariane, listes. Sert aussi de H1 quand `h1` est absent. */
  title: string;
  /** H1 de la page quand il doit différer du titre court : requête de recherche + précision métier. */
  h1?: string;
  /** Titre de la balise <title> (sans « | DocuPro », ajouté par la page), 60 caractères environ. */
  metaTitle: string;
  /** Méta-description : 140 à 160 caractères. */
  summary: string;
  /** Deux à quatre phrases : à quoi sert la fonctionnalité, pour qui, ce qu'elle change au quotidien. Accepte les liens « [texte](/chemin) ». */
  intro: string;
  /** Résumé « En bref » facultatif, affiché juste sous le H1 (trois phrases). */
  enBref?: string;
  /** Sections éditoriales facultatives (H2) : usage, définitions, contenu attendu… Avant la liste des actions. */
  sections?: WikiSection[];
  /** Modules de l'application concernés. */
  modules: WikiModuleId[];
  profiles: WikiProfile[];
  /** Chemin dans le menu de l'application : « Docu-Archives › Recherche ». */
  menu?: string;
  status: WikiStatus;
  actions: WikiAction[];
  faq?: WikiFaq[];
  /** Fonctionnalités liées, sous la forme « domaine/fonctionnalite ». */
  related?: string[];
};

export type WikiDomain = {
  slug: string;
  title: string;
  metaTitle: string;
  summary: string;
  intro: string;
  features: WikiFeature[];
};
