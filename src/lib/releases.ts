// Journal des versions de l'application DocuPro (page /versions).
// Source : l'historique du dépôt de l'application. Il n'existe pas de numéro de version officiel :
// chaque jalon est identifié par un libellé daté « AAAA.MM.JJ », la date d'un commit réel du jalon.
// La plus récente en tête. Règle éditoriale de content.ts : uniquement ce qui est livré, jamais de date à venir.

type Bilingual = { fr: string; en: string };

export type Release = {
  /** Libellé daté du jalon, AAAA.MM.JJ (affiché tel quel, sert aussi d'ancre) */
  version: string;
  /** Date de publication, AAAA-MM-JJ */
  date: string;
  title: Bilingual;
  items: Bilingual[];
  /** Petit jalon surtout fait de correctifs et de finitions */
  patch?: boolean;
};

/** Jalon surtout correctif (champ `patch` explicite) */
export const isPatch = (r: Release) => r.patch === true;

export const releases: Release[] = [
  {
    version: "2026.12.18",
    date: "2026-12-18",
    title: {
      fr: "Plusieurs organisations sur une même installation, bien cloisonnées",
      en: "Several organizations on one installation, kept strictly apart",
    },
    items: [
      {
        fr: "Une même installation peut accueillir plusieurs organisations : leurs archives, courriers, documents, recherches et fichiers restent cloisonnés",
        en: "A single installation can host several organizations: their archives, mail, documents, searches and files stay separate",
      },
      {
        fr: "Écrans de connexion adaptés, sélecteur d'organisation et administration propre à chaque organisation",
        en: "Adapted sign-in screens, organization selector and administration specific to each organization",
      },
      {
        fr: "Invitation des collaborateurs et gestion des comptes organisation par organisation",
        en: "Invitation of colleagues and account management, organization by organization",
      },
      {
        fr: "Console exploitant pour créer et suivre les organisations, avec possibilité de suspendre l'une d'elles",
        en: "Operator console to create and follow organizations, with the ability to suspend any of them",
      },
      {
        fr: "Workflows, agents, assistant et notifications également cloisonnés par organisation, avec leurs propres plafonds de consommation",
        en: "Workflows, agents, assistant and notifications also kept separate per organization, each with its own usage limits",
      },
      {
        fr: "Outil de reprise pour rattacher à une organisation les données d'une installation existante",
        en: "Migration tool to attach the data of an existing installation to an organization",
      },
      {
        fr: "Changement de mot de passe obligatoire pour l'exploitant à la première connexion",
        en: "Mandatory password change for the operator at first sign-in",
      },
    ],
  },
  {
    version: "2026.12.14",
    date: "2026-12-14",
    title: {
      fr: "Interface multilingue : français, anglais, espagnol et arabe",
      en: "Multilingual interface: French, English, Spanish and Arabic",
    },
    items: [
      {
        fr: "Toute l'application est disponible en français, en anglais, en espagnol et en arabe, avec un sélecteur de langue et la mémorisation de votre choix",
        en: "The whole application is available in French, English, Spanish and Arabic, with a language selector that remembers your choice",
      },
      {
        fr: "Arabe écrit de droite à gauche : menus, tableaux, tris et accords du pluriel adaptés",
        en: "Arabic is displayed right to left: menus, tables, sorting and plural forms are adapted",
      },
      {
        fr: "E-mails, exports et notifications envoyés dans la langue de l'utilisateur",
        en: "Emails, exports and notifications are sent in the user's language",
      },
      {
        fr: "Messages du serveur, des workflows, des agents et de l'assistant traduits dans les quatre langues",
        en: "Server messages, workflows, agents and the assistant are translated into all four languages",
      },
      {
        fr: "Erreurs des connecteurs de sources et intercalaires PDF également traduits",
        en: "Source connector errors and PDF separator sheets are also translated",
      },
    ],
  },
  {
    version: "2026.12.07",
    date: "2026-12-07",
    title: {
      fr: "Connexion protégée et tableau de bord des courriers plus fiable",
      en: "Protected sign-in and a more reliable mail dashboard",
    },
    items: [
      {
        fr: "Limitation du nombre d'essais de connexion, pour se protéger des tentatives répétées d'accès",
        en: "Sign-in attempts are rate-limited, to protect against repeated access attempts",
      },
      {
        fr: "Le jeton de connexion n'est plus lié à la session qui l'a émis, et un délai d'attente est appliqué à la connexion",
        en: "The sign-in token is no longer tied to the session that issued it, and sign-in now has a timeout",
      },
      {
        fr: "Tableau de bord des courriers : en lecture, il n'affiche plus de contenu conservé en mémoire qui pouvait être périmé",
        en: "Mail dashboard: when reading, it no longer shows cached content that could be out of date",
      },
      {
        fr: "Éditeur de documents : une seule version du moteur d'édition, pour un comportement plus stable",
        en: "Document editor: a single copy of the editing engine, for steadier behavior",
      },
    ],
  },
  {
    version: "2026.12.06",
    date: "2026-12-06",
    title: {
      fr: "Refonte de l'interface et de l'expérience utilisateur",
      en: "Interface and user experience overhaul",
    },
    items: [
      {
        fr: "Palette de commandes, lien d'évitement, titres d'onglet explicites et en-tête repliable avec menu « Plus »",
        en: "Command palette, skip link, explicit tab titles and a collapsible header with a “More” menu",
      },
      {
        fr: "Pages d'erreur et page introuvable plus claires ; session expirée avec retour à la page demandée après reconnexion",
        en: "Clearer error and not-found pages; expired sessions return you to the page you asked for after signing in again",
      },
      {
        fr: "Messages d'erreur selon la cause réelle : un accès refusé n'est plus confondu avec une panne, et un échec n'est plus confondu avec une liste vide",
        en: "Error messages that reflect the real cause: a denied access is no longer mistaken for an outage, and a failure no longer looks like an empty list",
      },
      {
        fr: "Tableaux qui tiennent dans la largeur de l'écran, filtres conservés dans l'adresse de la page, critères de recherche d'archives partageables et exports plus fiables",
        en: "Tables that fit the screen width, filters kept in the page address, shareable archive search criteria and more reliable exports",
      },
      {
        fr: "Docu-Courriers, Docu-Archives, Docu-Flow, GED collaborative et réglages repris écran par écran : états vides, confirmations plus claires, actions relançables en cas d'échec",
        en: "Docu-Courriers, Docu-Archives, Docu-Flow, collaborative DMS and settings reworked screen by screen: empty states, clearer confirmations, retryable actions after a failure",
      },
      {
        fr: "Tableaux de bord lisibles et utilisables au clavier, avec des graphiques ajustés sur petit écran",
        en: "Dashboards that are readable and keyboard-friendly, with charts adjusted for small screens",
      },
    ],
  },
  {
    version: "2026.11.23",
    date: "2026-11-23",
    title: {
      fr: "Finitions du design « Registre »",
      en: "“Registre” design polish",
    },
    patch: true,
    items: [
      {
        fr: "Tuiles, états et astérisques des champs obligatoires retouchés après revue",
        en: "Tiles, states and required-field asterisks refined after review",
      },
      {
        fr: "Les tableaux de bord indiquent clairement quand une lecture a échoué",
        en: "Dashboards now clearly say when loading failed",
      },
      {
        fr: "Messages d'erreur de Docu-Flow plus lisibles, sans adresse technique brute",
        en: "More readable Docu-Flow error messages, without raw technical addresses",
      },
    ],
  },
  {
    version: "2026.11.22",
    date: "2026-11-22",
    title: {
      fr: "Docu-Flow, assistant intégré et nouveau design « Registre »",
      en: "Docu-Flow, built-in assistant and new “Registre” design",
    },
    items: [
      {
        fr: "Docu-Flow : workflows durables avec boîte de tâches, suivi des instances et éditeur graphique, avec relances par minuterie",
        en: "Docu-Flow: durable workflows with a task inbox, instance tracking and a graphical editor, with timer-based reminders",
      },
      {
        fr: "Déclenchement automatique d'un workflow à l'arrivée d'un courrier ou d'un document, à une échéance ou à un seuil atteint",
        en: "Workflows start automatically when a mail or document arrives, at a deadline or when a threshold is reached",
      },
      {
        fr: "Agents prêts à l'emploi avec niveaux d'autonomie et garde-fous, et création d'un workflow en le décrivant en langage naturel",
        en: "Ready-to-use agents with autonomy levels and safeguards, and workflow creation by describing it in plain language",
      },
      {
        fr: "Plafonds de consommation et outils autorisés réglables pour les agents",
        en: "Adjustable usage limits and allowed tools for agents",
      },
      {
        fr: "Assistant DocuPro intégré : panneau accessible partout, historique des conversations, actions exécutées seulement après votre confirmation (ou refusées, ou expirées)",
        en: "Built-in DocuPro assistant: panel available everywhere, conversation history, actions carried out only after your confirmation (or declined, or expired)",
      },
      {
        fr: "Design « Registre » : nouveau thème, navigation, listes et référentiels",
        en: "“Registre” design: new theme, navigation, lists and reference data",
      },
    ],
  },
  {
    version: "2026.11.21",
    date: "2026-11-21",
    title: {
      fr: "GED collaborative et intelligence artificielle",
      en: "Collaborative document management and artificial intelligence",
    },
    items: [
      {
        fr: "Espaces de travail et versions de documents, avec gestion des droits",
        en: "Workspaces and document versions, with access rights management",
      },
      {
        fr: "Connecteurs de sources : dossiers surveillés, messagerie, Google Drive et Microsoft 365 en lecture seule, WhatsApp Business avec expéditeurs autorisés",
        en: "Source connectors: watched folders, mailbox, read-only Google Drive and Microsoft 365, WhatsApp Business with authorized senders",
      },
      {
        fr: "Recherche sémantique et questions-réponses sur vos documents, dans le respect des droits d'accès de chacun",
        en: "Semantic search and question answering over your documents, respecting each person's access rights",
      },
      {
        fr: "Gouvernance : détection des doublons, repérage des données personnelles et niveaux de sensibilité",
        en: "Governance: duplicate detection, personal data spotting and sensitivity levels",
      },
      {
        fr: "Éditeur de documents collaboratif, pour écrire à plusieurs en même temps",
        en: "Collaborative document editor, to write together at the same time",
      },
      {
        fr: "Rédaction assistée par l'IA directement dans l'éditeur",
        en: "AI-assisted writing directly in the editor",
      },
      {
        fr: "Masquage des informations sensibles avant tout traitement par l'IA et journal des opérations",
        en: "Sensitive information is masked before any AI processing, and operations are logged",
      },
    ],
  },
  {
    version: "2026.09.18",
    date: "2026-09-18",
    title: {
      fr: "Mise en production conteneurisée",
      en: "Containerized production deployment",
    },
    items: [
      {
        fr: "L'application est livrée en conteneurs, pour un déploiement en production reproductible",
        en: "The application is delivered in containers, for a repeatable production deployment",
      },
      {
        fr: "Contrôle de vérification après déploiement, conçu pour une production qui porte de vraies données",
        en: "Post-deployment verification, designed for a production environment holding real data",
      },
      {
        fr: "Fiabilisation de la construction de l'application avant publication",
        en: "More reliable application build ahead of publication",
      },
    ],
  },
  {
    version: "2026.09.08",
    date: "2026-09-08",
    title: {
      fr: "État de référence et amélioration pour mobile",
      en: "Baseline and mobile improvements",
    },
    items: [
      {
        fr: "Docu-Archives : intercalaires à QR code, acquisition de documents scannés par lot, recherche plein texte et export (le mode avec intercalaires QR et OCR n'est plus proposé à l'écran d'acquisition)",
        en: "Docu-Archives: QR code separator sheets, batch acquisition of scanned documents, full-text search and export (the QR separator and OCR mode is no longer offered on the acquisition screen)",
      },
      {
        fr: "Cycle de vie des archives (durée d'utilité administrative, sort final, épuration) et prêt ou communication de documents",
        en: "Archive lifecycle (retention period, final disposition, disposal) and document lending or communication",
      },
      {
        fr: "Docu-Courriers : bureau d'ordre, imputation, parapheur, échéances, validation et décharges",
        en: "Docu-Courriers: mailroom, assignment, signing folder, deadlines, validation and receipts",
      },
      {
        fr: "Interface utilisable sur téléphone : recherche globale accessible, fenêtres pleine largeur et visionneuse PDF ajustée",
        en: "Interface usable on a phone: reachable global search, full-width dialogs and a fitted PDF viewer",
      },
      {
        fr: "Zones tactiles confortables, infobulles atteignables au doigt, filtres repliables et tableaux qui ne débordent plus de la page",
        en: "Comfortable touch targets, tooltips reachable by touch, collapsible filters and tables that no longer overflow the page",
      },
    ],
  },
];
