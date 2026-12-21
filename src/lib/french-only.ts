// Pages publiées en français seulement (pages thématiques) : le sélecteur de langue
// renvoie vers l'accueil anglais plutôt que vers une page inexistante.
// Liste tenue à jour avec src/lib/landings-archives.ts et landings-courriers.ts (vérifié au build : voir landings.ts).
export const frenchOnlyPaths = [
  "/logiciel-ged-sae",
  "/ged-vs-dossiers-partages-excel",
  "/archivage-electronique-sae",
  "/numerisation-par-qr-intercalaires",
  "/ocr-recherche-plein-texte",
  "/duree-utilite-administrative-sort-final",
  "/pret-communication-documents-archives",
  "/securite-documentaire-droits-acces",
  "/gestion-courrier-bureau-ordre",
  "/parapheur-electronique-circuit-validation",
  "/imputation-echeances-courrier",
  "/tableau-de-bord-courrier-suivi",
  "/archivage-administration-publique-afrique-francophone",
  "/migration-ged-legacy",
  "/dematerialisation-administration",
];

// Rubriques entières en français seulement (toutes leurs sous-pages) : les guides et les événements.
// Le wiki des fonctionnalités et la FAQ sont bilingues.
export const frenchOnlyPrefixes = ["/guides", "/evenements"];

export const isFrenchOnly = (path: string) =>
  frenchOnlyPaths.includes(path) || frenchOnlyPrefixes.some((p) => path === p || path.startsWith(`${p}/`));
