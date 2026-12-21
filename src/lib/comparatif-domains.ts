// Domaines du comparatif, sans les données : le menu les importe sur toutes les pages.
// Libellés bilingues : `d.label[locale]`, `d.pitch[locale]`.

export const domains = [
  { id: "acquisition", label: { fr: "Acquisition et numérisation", en: "Acquisition and scanning" }, pitch: { fr: "Acquisition par lot, indexation, dépôt des scans du courrier depuis le poste de scan.", en: "Batch acquisition, indexing, hand-off of mail scans from the scanning workstation." } },
  { id: "recherche", label: { fr: "Recherche et consultation", en: "Search and viewing" }, pitch: { fr: "Plein texte, filtres combinés et visionneuse intégrée.", en: "Full text, combined filters and a built-in viewer." } },
  { id: "classement", label: { fr: "Classement et métadonnées", en: "Filing and metadata" }, pitch: { fr: "Plan de classement, types de document, champs d'indexation.", en: "Classification plan, document types, indexing fields." } },
  { id: "cycle-de-vie", label: { fr: "Cycle de vie archivistique", en: "Archival life cycle" }, pitch: { fr: "DUA, sort final, mode de destruction et épuration.", en: "Retention period, final disposition, destruction method and purge." } },
  { id: "pret", label: { fr: "Prêt et communication", en: "Lending and circulation" }, pitch: { fr: "Sortie d'un document, retour et historique.", en: "Checking a document out, return and history." } },
  { id: "courrier", label: { fr: "Courrier", en: "Mail" }, pitch: { fr: "Enregistrement, imputation, parapheur et échéances.", en: "Registration, assignment, sign-off queue and due dates." } },
  { id: "securite", label: { fr: "Sécurité, droits et traçabilité", en: "Security, rights and traceability" }, pitch: { fr: "Rôles, droits par type et par document, scellement, journaux.", en: "Roles, rights per type and per document, sealing, logs." } },
  { id: "export", label: { fr: "Export et réversibilité", en: "Export and reversibility" }, pitch: { fr: "Sortir vos données et vos fichiers, sans les perdre.", en: "Get your data and files out, without losing them." } },
  { id: "deploiement", label: { fr: "Déploiement et exploitation", en: "Deployment and operations" }, pitch: { fr: "Votre infrastructure, tableaux de bord et notifications.", en: "Your infrastructure, dashboards and notifications." } },
] as const;

export type DomainId = (typeof domains)[number]["id"];

/** Chemin sans préfixe de langue : passer par SmartLink ou `href()` (useI18n) pour le localiser. */
export const comparatifHref = (domain?: DomainId) => (domain ? `/comparatif#${domain}` : "/comparatif");
