// Maillage interne entrant du wiki : fiche cible → fiches qui la citent dans leur bloc « À lire aussi ».
// Chaque fiche reçoit au moins deux liens entrants, depuis des fiches du même thème ; les liens sont rendus côté serveur
// (HTML initial), avec le titre de la fiche comme ancre. S'ajoute aux champs `related` de chaque fiche.
// Format des clés : « domaine/fonctionnalite » (identique en français et en anglais). Vérifié au chargement par index.ts
// et par tests/unit/wiki-links.test.ts (adresses existantes, pas d'auto-lien).

export const liensEntrants: Record<string, string[]> = {
  // Administration et utilisateurs
  "administration-et-utilisateurs/connexion-et-profil": ["administration-et-utilisateurs/identite-et-e-mails", "tableaux-de-bord/notifications"],
  "administration-et-utilisateurs/identite-et-e-mails": ["administration-et-utilisateurs/utilisateurs-et-roles", "administration-et-utilisateurs/parametrage-des-courriers"],
  "administration-et-utilisateurs/administration-de-la-plateforme": ["administration-et-utilisateurs/utilisateurs-et-roles", "connecteurs-workflows-et-ia/parametrage-de-l-ia"],

  // Connecteurs, workflows et IA
  "connecteurs-workflows-et-ia/connecteurs": ["gouvernance-et-securite/nettoyage-et-gouvernance", "espaces-et-editeur/espaces-de-travail"],
  "connecteurs-workflows-et-ia/workflows-docu-flow": ["imputation-et-parapheur/suivi-et-validation", "connecteurs-workflows-et-ia/recherche-ia-et-questions"],

  // Courriers et bureau d'ordre
  "courriers-bureau-d-ordre/documents-scannes-et-agent-de-numerisation": ["acquisition-et-ocr/acquisition-par-lot", "imputation-et-parapheur/controle-des-courriers-arrives"],
  "courriers-bureau-d-ordre/courrier-de-depart-et-decharge": ["imputation-et-parapheur/suivi-et-validation", "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive"],

  // Espaces et éditeur
  "espaces-et-editeur/espaces-de-travail": ["administration-et-utilisateurs/utilisateurs-et-roles", "gouvernance-et-securite/droits-par-document"],

  // Imputation et parapheur
  "imputation-et-parapheur/parapheur": ["courriers-bureau-d-ordre/fiche-d-un-courrier", "tableaux-de-bord/tableau-de-bord-courriers"],

  // Prêt et communication
  "pret-et-communication/suivi-des-documents-communiques": ["recherche-et-export/fiche-d-un-document", "cycle-de-vie-documentaire/dua-expirees-et-epuration"],

  // Recherche et export
  "recherche-et-export/export-des-resultats": ["recherche-et-export/fiche-d-un-document", "tableaux-de-bord/tableau-de-bord-archives"],
  "recherche-et-export/recherche-globale-et-raccourcis": ["tableaux-de-bord/tableau-de-bord-archives", "administration-et-utilisateurs/connexion-et-profil"],

  // Tableaux de bord
  "tableaux-de-bord/tableau-de-bord-archives": ["recherche-et-export/recherche-multicritere", "cycle-de-vie-documentaire/regles-de-conservation"],
};
