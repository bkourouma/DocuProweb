/**
 * Guides pratiques de DocuPro (rubrique /guides), en français seulement : la rubrique entière est déclarée
 * dans src/lib/french-only.ts (préfixe « /guides »).
 *
 * Règle éditoriale (contenus.md) : on ne présente que ce qui est en production ; jamais de date de livraison,
 * jamais de chiffre, de client, de norme, de loi ou de prix inventé. Les prix ne s'écrivent pas ici : renvoyer vers /tarifs.
 *
 * Dans les textes, « [texte](/chemin) » devient un lien interne (voir src/components/inline-links.tsx).
 */

export type GuideListItem = string | { title: string; text: string };

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: GuideListItem[] }
  | { type: "ol"; items: GuideListItem[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][]; highlightLast?: boolean }
  | { type: "note"; text: string };

export type GuideSection = { id: string; title: string; blocks: GuideBlock[] };

export type GuideSource = { label: string; url: string };

export type Guide = {
  slug: string;
  /** Balise <title> complète (60 caractères au plus) */
  metaTitle: string;
  /** Meta description (160 caractères au plus) */
  metaDescription: string;
  /** Titre H1 de l'article */
  h1: string;
  /** Rubrique affichée au-dessus du titre */
  eyebrow: string;
  /** Résumé court pour les cartes de l'index */
  summary: string;
  intro: string;
  /** Dates ISO (AAAA-MM-JJ) : publication et dernière mise à jour réelle du contenu */
  published: string;
  updated: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  /** Sources externes consultées (liens sortants) */
  sources?: { title: string; items: GuideSource[] };
  /** Mention affichée avant la FAQ (avertissement juridique…) */
  disclaimer?: string;
  /** Slugs d'autres guides à lire ensuite */
  related: string[];
  /** Pages produit à consulter, hors guides */
  productLinks: { label: string; href: string; text: string }[];
  cta: { title: string; text: string };
};

/* ------------------------------------------------------------------ Article 1 : choisir une GED */

const choisirGed: Guide = {
  slug: "choisir-une-ged-criteres",
  metaTitle: "Choisir une GED : critères et questions à poser",
  metaDescription:
    "Comment choisir une GED : classement, numérisation, recherche, droits d'accès et conservation. Les critères et les questions à poser avant de vous engager.",
  h1: "Comment choisir une GED : critères et questions à poser",
  eyebrow: "Guide GED et archivage",
  summary:
    "Les critères qui comptent vraiment pour choisir une GED, les questions à poser lors d'une démonstration et les erreurs à éviter pendant l'évaluation.",
  intro:
    "Choisir une GED (gestion électronique de documents) engage votre organisation pour longtemps : on y range des années de documents, et toute l'équipe s'en sert chaque jour. Les listes de fonctions se ressemblent toutes, ce qui rend la comparaison trompeuse. Ce guide vous donne une méthode : partir de vos besoins, vérifier sept critères, poser les bonnes questions et tester l'outil sur vos propres documents. Pour une vue d'ensemble d'une solution complète, voyez notre page [logiciel GED et SAE](/logiciel-ged-sae).",
  published: "2026-12-21",
  updated: "2026-12-21",
  sections: [
    {
      id: "partir-du-besoin",
      title: "Partir du besoin, pas de la liste de fonctions",
      blocks: [
        {
          type: "p",
          text: "Avant de regarder un outil, écrivez ce que vous voulez changer. Une GED sert à retrouver vite un document, à savoir qui peut le voir et à le conserver aussi longtemps que nécessaire. Si votre problème principal est ailleurs, par exemple le suivi du courrier, le critère de choix change.",
        },
        {
          type: "ol",
          items: [
            { title: "Décrivez vos documents.", text: "Quels types (contrats, dossiers du personnel, factures, courriers, comptes rendus) ? Papier, numérique ou les deux ? Quel volume à numériser au démarrage et quel flux ensuite ?" },
            { title: "Nommez les utilisateurs.", text: "Qui dépose, qui consulte, qui valide, qui administre ? Un outil agréable pour l'administrateur peut être pénible pour les agents qui saisissent." },
            { title: "Listez vos douleurs actuelles.", text: "Documents introuvables, versions multiples, droits d'accès flous, armoires pleines, absence de règle de destruction. Chaque douleur deviendra un critère à tester." },
            { title: "Fixez ce qui est obligatoire.", text: "Séparez les exigences indispensables des souhaits. Cela évite de choisir sur un détail séduisant." },
          ],
        },
      ],
    },
    {
      id: "sept-criteres",
      title: "Les sept critères à vérifier",
      blocks: [
        {
          type: "p",
          text: "Le tableau suivant résume les points à contrôler et la question à poser au fournisseur. Demandez à voir la réponse à l'écran plutôt que de la lire dans une brochure.",
        },
        {
          type: "table",
          caption: "Critères de choix d'une GED et question à poser",
          head: ["Critère", "Question à poser", "Ce que vous devez voir"],
          rows: [
            ["Classement", "Peut-on organiser les documents en arbre, avec des types de document et des champs propres à chaque type ?", "Un plan de classement et des dossiers paramétrables sans développement"],
            ["Numérisation", "Comment entre un lot de documents papier ? Faut-il tout saisir à la main ?", "Un téléversement des PDF, une étape d'indexation et une recherche qui exploite le texte OCR lorsqu'il existe"],
            ["Recherche", "Retrouve-t-on un document par son contenu et par ses métadonnées ?", "Une recherche plein texte et des filtres avancés"],
            ["Droits d'accès", "Qui voit quoi, et peut-on aller jusqu'au document ?", "Des droits par type de document, par document et des niveaux de confidentialité"],
            ["Traçabilité", "Sait-on qui a fait quoi, et peut-on vérifier qu'un document n'a pas été modifié ?", "Un historique des actions et une vérification d'intégrité"],
            ["Conservation", "Peut-on définir une durée de conservation et un sort final par type de document ?", "Des règles de conservation et un écran des documents arrivés à échéance"],
            ["Prise en main", "Une personne non technique peut-elle l'utiliser seule après une courte formation ?", "Une interface web claire, utilisable dans un navigateur"],
          ],
          highlightLast: false,
        },
      ],
    },
    {
      id: "numerisation-et-recherche",
      title: "Numérisation et recherche : les deux usages quotidiens",
      blocks: [
        {
          type: "p",
          text: "Une GED est utile le jour où l'on retrouve ce que l'on cherche. Tout ce qui précède cette recherche, c'est-à-dire la numérisation et l'indexation, détermine la qualité de ce que vous retrouverez.",
        },
        { type: "h3", text: "Questions sur l'entrée des documents" },
        {
          type: "ul",
          items: [
            "Peut-on numériser par lot, avec un séparateur entre les documents, plutôt que fichier par fichier ?",
            "Le texte des documents numérisés est-il reconnu (OCR) pour être retrouvé par la recherche ?",
            "Les champs de description sont-ils préremplis selon le type de document, avec une validation humaine avant l'enregistrement ?",
            "Existe-t-il un moyen d'envoyer automatiquement les fichiers du poste de scan vers l'application ?",
          ],
        },
        { type: "h3", text: "Questions sur la recherche" },
        {
          type: "ul",
          items: [
            "La recherche porte-t-elle sur le libellé, la référence et le texte du document ?",
            "Peut-on filtrer par type, dossier, plan de classement, type de fichier et période ?",
            "Peut-on exporter une liste de résultats vers un tableur ou un document ?",
          ],
        },
        {
          type: "p",
          text: "Notre guide sur la [numérisation par lot et intercalaires QR](/guides/numeriser-par-lot-qr-bonnes-pratiques) détaille ces étapes, et la page [OCR et recherche plein texte](/ocr-recherche-plein-texte) explique ce que la recherche couvre.",
        },
      ],
    },
    {
      id: "securite-et-conservation",
      title: "Droits d'accès, traçabilité et conservation",
      blocks: [
        {
          type: "p",
          text: "Ce sont les critères que l'on oublie en démonstration, car ils sont moins visibles. Ils comptent pourtant dès qu'un document est sensible ou doit être conservé durablement.",
        },
        {
          type: "ul",
          items: [
            { title: "Droits fins.", text: "Vérifiez que l'on peut accorder des droits par type de document, par utilisateur ou par rôle, et restreindre un document précis. Un simple « tout le monde voit tout » ne suffit pas." },
            { title: "Confidentialité.", text: "Des niveaux ordonnés, du plus ouvert au plus fermé, évitent de gérer chaque cas à la main." },
            { title: "Journal.", text: "Demandez où l'on voit l'historique des actions sur un document, et qui peut le consulter." },
            { title: "Intégrité.", text: "Une empreinte et un scellement permettent de vérifier qu'un fichier n'a pas changé. Demandez comment se fait la vérification." },
            { title: "Cycle de vie.", text: "La durée d'utilité administrative (DUA), le sort final et le mode de destruction doivent se paramétrer par type de document. Voir notre guide sur les [règles de conservation](/guides/calendrier-conservation-dua-sort-final)." },
          ],
        },
        {
          type: "note",
          text: "Méfiez-vous des promesses de conformité automatique. Un outil vous aide à appliquer vos règles ; il ne remplace pas la décision de votre responsable des archives ni l'avis de votre service juridique.",
        },
      ],
    },
    {
      id: "evaluer-sur-vos-documents",
      title: "Évaluer l'outil sur vos propres documents",
      blocks: [
        {
          type: "p",
          text: "Une démonstration sur des données de démonstration ne prouve rien. Demandez à tester avec vos documents réels, y compris les plus difficiles : scans de mauvaise qualité, documents sensibles, dossiers volumineux.",
        },
        {
          type: "ol",
          items: [
            "Choisissez un échantillon représentatif de vos documents, avec au moins un cas compliqué par type.",
            "Faites-le charger par un agent qui n'a pas participé au choix, sans aide du fournisseur.",
            "Mesurez ce qui se passe : combien de temps prend l'indexation, combien de champs faut-il corriger, la recherche retrouve-t-elle les documents ?",
            "Testez les droits : un utilisateur sans droit voit-il vraiment moins ?",
            "Demandez comment se déroulerait la reprise de vos documents existants et qui s'en charge.",
          ],
        },
      ],
    },
    {
      id: "erreurs-courantes",
      title: "Les erreurs courantes",
      blocks: [
        {
          type: "ul",
          items: [
            { title: "Choisir sur l'interface seule.", text: "Une belle démonstration cache parfois un paramétrage lourd. Regardez qui configure le plan de classement et les champs." },
            { title: "Oublier le courrier.", text: "Si l'essentiel de vos flux passe par le courrier arrivée et départ, vérifiez que l'outil le traite, ou qu'un module dédié existe. Voir notre guide sur le [circuit du courrier](/guides/organiser-le-bureau-d-ordre-courrier)." },
            { title: "Négliger la conduite du changement.", text: "Le meilleur outil échoue si personne n'est formé ni responsable du classement." },
            { title: "Comparer des prix sans comparer le périmètre.", text: "Vérifiez ce qui est inclus avant de comparer. Pour DocuPro, la page [Tarifs](/tarifs) donne les conditions." },
            { title: "Reprendre un désordre tel quel.", text: "Numériser un classement confus ne le rend pas clair. Profitez de la migration pour remettre de l'ordre." },
          ],
        },
        {
          type: "p",
          text: "Si vous hésitez entre une GED et des dossiers partagés sur un serveur, la page [GED ou dossiers partagés et tableurs](/ged-vs-dossiers-partages-excel) pose les différences utiles.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Quelle différence entre une GED et un SAE ?",
      a: "Une GED gère les documents au quotidien : dépôt, classement, recherche, droits. Un système d'archivage électronique (SAE) ajoute la conservation dans la durée : règles de conservation, sort final, intégrité. DocuPro réunit les deux dans une seule interface.",
    },
    {
      q: "Faut-il numériser tous les anciens documents avant de commencer ?",
      a: "Non. On commence en général par un périmètre limité, un service ou quelques types de document, puis on étend. Cela permet de valider le classement avant de numériser en masse.",
    },
    {
      q: "Combien de temps faut-il pour évaluer une GED sérieusement ?",
      a: "Le temps d'un essai sur vos documents réels, avec les agents qui s'en serviront. Une évaluation sur de simples captures d'écran ne suffit pas. Prévoyez un échantillon varié et une grille de critères commune à tous les participants.",
    },
    {
      q: "Une GED doit-elle être installée sur nos serveurs ?",
      a: "Cela dépend de votre contexte. DocuPro s'utilise dans un navigateur web. Pour connaître les options de déploiement et les conditions, [contactez-nous](/contact).",
    },
    {
      q: "Qui doit participer au choix ?",
      a: "Au minimum un représentant des utilisateurs quotidiens, le responsable des archives ou du classement, la direction informatique et un décideur. Les agents qui numérisent et indexent doivent être associés dès l'essai.",
    },
  ],
  related: ["plan-de-classement-et-metadonnees", "numeriser-par-lot-qr-bonnes-pratiques"],
  productLinks: [
    { label: "Logiciel GED et SAE", href: "/logiciel-ged-sae", text: "Une vue d'ensemble de DocuPro : Docu-Archives et Docu-Courriers dans une seule interface." },
    { label: "GED ou dossiers partagés", href: "/ged-vs-dossiers-partages-excel", text: "Les limites des dossiers partagés et des tableurs, et ce que change une GED." },
    { label: "Tarifs", href: "/tarifs", text: "Les conditions et le périmètre inclus, pour comparer sur des bases claires." },
  ],
  cta: {
    title: "Testez DocuPro sur vos propres documents",
    text: "Parlez-nous de votre besoin : nous vous montrons comment DocuPro répond à vos critères. [Contactez-nous](/contact).",
  },
};

/* ------------------------------------------------------------------ Article 2 : plan de classement et métadonnées */

const planClassement: Guide = {
  slug: "plan-de-classement-et-metadonnees",
  metaTitle: "Plan de classement et métadonnées : méthode pas à pas",
  metaDescription:
    "Construisez un plan de classement clair : arbre, dossiers, types de document, métadonnées par type et listes de valeurs. Méthode, exemples et erreurs à éviter.",
  h1: "Construire un plan de classement et des métadonnées",
  eyebrow: "Guide classement",
  summary:
    "Arbre de classement, dossiers, types de document, métadonnées par type et listes de valeurs : une méthode simple pour que chaque document se retrouve.",
  intro:
    "Un plan de classement bien pensé rend la GED évidente pour tous ; un plan mal pensé la rend pénible, quel que soit l'outil. Le travail se fait en trois temps : organiser l'arbre, définir les types de document, puis décrire chaque type par quelques métadonnées. Ce guide vous donne la méthode, des exemples et les erreurs à éviter. Il s'applique à toute organisation, et il se prolonge dans DocuPro, où le paramétrage de [Docu-Archives](/logiciel-ged-sae) reprend ces notions.",
  published: "2026-12-21",
  updated: "2026-12-21",
  sections: [
    {
      id: "distinguer-les-notions",
      title: "Distinguer plan de classement, dossiers, types et métadonnées",
      blocks: [
        {
          type: "p",
          text: "Quatre notions se confondent souvent. Les séparer est la première étape, car chacune répond à une question différente.",
        },
        {
          type: "table",
          caption: "Les quatre notions du classement",
          head: ["Notion", "Question à laquelle elle répond", "Exemple"],
          rows: [
            ["Plan de classement", "À quelle fonction ou activité se rattache le document ?", "Ressources humaines, Finances, Marchés"],
            ["Dossier", "À quelle affaire, personne ou période appartient-il ?", "Dossier d'un agent, marché d'une année"],
            ["Type de document", "De quelle nature est-il ?", "Contrat, facture, procès-verbal, note"],
            ["Métadonnées", "Quelles informations le décrivent et permettent de le retrouver ?", "Date, numéro, fournisseur, objet"],
          ],
        },
        {
          type: "p",
          text: "Dans DocuPro, le plan de classement et les dossiers sont deux arbres distincts, et les types de document portent les métadonnées. Un même document peut donc être situé par fonction (plan), par affaire (dossier) et décrit par son type.",
        },
      ],
    },
    {
      id: "construire-larbre",
      title: "Construire l'arbre de classement",
      blocks: [
        {
          type: "p",
          text: "Un bon arbre reflète les activités de l'organisation, pas son organigramme. Les services changent de nom ; les activités durent.",
        },
        {
          type: "ol",
          items: [
            { title: "Listez les activités.", text: "Partez des missions de l'organisation : gérer le personnel, acheter, budgéter, communiquer, produire. Ce sont vos branches principales." },
            { title: "Limitez la profondeur.", text: "Trois niveaux suffisent souvent. Au-delà, on se perd et on hésite entre deux branches voisines." },
            { title: "Évitez les rubriques « Divers ».", text: "Un document sans place claire révèle une branche manquante ; ne le cachez pas dans un fourre-tout." },
            { title: "Nommez de façon stable.", text: "Des libellés courts, au singulier ou au pluriel de façon cohérente, sans abréviation que seuls les anciens comprennent." },
            { title: "Faites relire.", text: "Soumettez l'arbre à des agents de plusieurs services : s'ils hésitent sur où ranger un document, corrigez." },
          ],
        },
        {
          type: "note",
          text: "Règle pratique : si deux personnes rangent le même document à deux endroits différents, l'arbre est ambigu. Précisez le libellé ou fusionnez les branches.",
        },
      ],
    },
    {
      id: "dossiers-et-types",
      title: "Dossiers et types de document",
      blocks: [
        {
          type: "p",
          text: "Les dossiers regroupent les documents d'une même affaire, d'une même personne ou d'une même période. Ils forment eux aussi un arbre, qui peut suivre vos usages : par service, puis par année, puis par affaire.",
        },
        { type: "h3", text: "Définir les types de document" },
        {
          type: "p",
          text: "Un type de document est une catégorie homogène : mêmes informations à saisir, mêmes droits, mêmes règles de conservation. Si deux documents n'ont pas les mêmes besoins, ce sont deux types.",
        },
        {
          type: "ul",
          items: [
            "Un type par nature de document (facture, contrat, procès-verbal), pas par service.",
            "Un nombre raisonnable : commencez par les types les plus fréquents et ajoutez les autres plus tard.",
            "Un nom que les agents reconnaissent dans le langage de leur métier.",
            "Un rattachement par défaut au plan de classement et au dossier, pour éviter la saisie répétitive.",
          ],
        },
        {
          type: "p",
          text: "Dans DocuPro, le paramétrage du type préremplit le type de document, le dossier, le plan de classement et la confidentialité lors d'une acquisition ; l'agent peut les modifier si besoin. Choisir ces valeurs par défaut est donc un vrai gain de temps pour tout le monde.",
        },
      ],
    },
    {
      id: "metadonnees-par-type",
      title: "Choisir les métadonnées de chaque type",
      blocks: [
        {
          type: "p",
          text: "Les métadonnées sont les champs qui décrivent un document. Trop peu, et on ne retrouve rien ; trop, et personne ne les remplit. Demandez-vous pour chaque champ : sert-il à retrouver, à filtrer ou à prouver quelque chose ?",
        },
        {
          type: "table",
          caption: "Les formats de métadonnées disponibles dans DocuPro",
          head: ["Format", "Usage typique", "Exemple"],
          rows: [
            ["Texte", "Information courte et libre", "Nom du fournisseur"],
            ["Nombre entier", "Quantité ou numéro", "Nombre de pièces"],
            ["Date", "Date d'un acte ou d'un événement", "Date de signature"],
            ["Texte long", "Description détaillée", "Objet du marché"],
            ["Oui / non", "Information binaire", "Original conservé"],
            ["Liste de valeurs", "Choix parmi des valeurs fixes", "Statut du dossier"],
          ],
        },
        {
          type: "h3",
          text: "Un exemple pour un type « Contrat »",
        },
        {
          type: "ul",
          items: [
            { title: "Référence du contrat", text: "texte, pour retrouver le document par son numéro." },
            { title: "Cocontractant", text: "texte, pour filtrer par partenaire." },
            { title: "Date de signature", text: "date, pour trier et délimiter une période." },
            { title: "Objet", text: "texte long, pour décrire le contenu." },
            { title: "Statut", text: "liste de valeurs (en cours, terminé, résilié), pour éviter les variantes d'orthographe." },
          ],
        },
        {
          type: "p",
          text: "Dans DocuPro, les champs d'indexation sont générés selon le type de document choisi : l'agent ne voit que ceux qui concernent le document en cours. Les métadonnées nourrissent aussi les filtres de la [recherche plein texte](/ocr-recherche-plein-texte).",
        },
      ],
    },
    {
      id: "listes-de-valeurs",
      title: "Utiliser les listes de valeurs",
      blocks: [
        {
          type: "p",
          text: "Dès qu'un champ ne peut prendre qu'un petit nombre de valeurs, préférez une liste à un texte libre. La saisie est plus rapide et les résultats de recherche plus fiables.",
        },
        {
          type: "ul",
          items: [
            "Un texte libre produit « En cours », « en cours », « encours » : trois valeurs pour un même état. Une liste n'en offre qu'une.",
            "Rédigez des valeurs mutuellement exclusives : une personne doit pouvoir choisir sans hésiter.",
            "Prévoyez une valeur pour le cas « non applicable » plutôt que de laisser le champ vide.",
            "Gardez la liste courte. Si elle dépasse la vingtaine de lignes, c'est peut-être un type de document ou un dossier qu'il fallait créer.",
          ],
        },
      ],
    },
    {
      id: "erreurs-et-evolution",
      title: "Erreurs courantes et évolution du plan",
      blocks: [
        {
          type: "ul",
          items: [
            { title: "Copier l'organigramme.", text: "Après une réorganisation, le plan devient faux. Suivez les activités." },
            { title: "Multiplier les champs obligatoires.", text: "Chaque champ obligatoire ralentit l'indexation. Gardez le strict nécessaire." },
            { title: "Créer des types trop proches.", text: "Deux types qui ne diffèrent que par le nom compliquent la recherche sans rien apporter." },
            { title: "Ne pas documenter.", text: "Rédigez une page qui explique l'arbre, les types et les champs. Les nouveaux arrivants vous remercieront." },
            { title: "Ne pas prévoir de responsable.", text: "Désignez une personne qui valide toute création de branche, de type ou de champ." },
          ],
        },
        {
          type: "p",
          text: "Un plan vit. Revoyez-le périodiquement avec les utilisateurs, ajoutez ce qui manque et retirez ce qui ne sert pas. Associez dès le départ les règles de conservation à chaque type, comme l'explique notre guide sur les [règles de conservation](/guides/calendrier-conservation-dua-sort-final). Pour la numérisation de vos documents existants, voyez le guide sur la [numérisation par lot](/guides/numeriser-par-lot-qr-bonnes-pratiques).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Par où commencer pour un plan de classement ?",
      a: "Par les activités de l'organisation et les documents les plus utilisés. Dressez la liste des types de document fréquents, rattachez-les à des branches, puis faites valider par quelques utilisateurs avant de paramétrer.",
    },
    {
      q: "Peut-on modifier le plan après avoir commencé à classer ?",
      a: "Oui, un plan évolue. Mieux vaut cependant stabiliser les branches principales avant la numérisation en masse, car déplacer un grand nombre de documents demande du temps.",
    },
    {
      q: "Combien de métadonnées faut-il par type ?",
      a: "Le moins possible : celles qui servent à retrouver ou à filtrer les documents. Quelques champs bien choisis valent mieux qu'une longue liste que personne ne remplit.",
    },
    {
      q: "Quelle différence entre un dossier et un type de document ?",
      a: "Le dossier regroupe des documents autour d'une affaire, d'une personne ou d'une période. Le type décrit la nature du document (contrat, facture) et fixe ses champs, ses droits et sa règle de conservation.",
    },
    {
      q: "Les types de document sont-ils liés aux droits d'accès ?",
      a: "Oui. Dans DocuPro, les droits peuvent être donnés par type de document, par utilisateur ou par rôle. Bien définir les types facilite donc aussi la gestion des accès.",
    },
  ],
  related: ["choisir-une-ged-criteres", "numeriser-par-lot-qr-bonnes-pratiques"],
  productLinks: [
    { label: "Logiciel GED et SAE", href: "/logiciel-ged-sae", text: "Le paramétrage du plan de classement, des dossiers et des types dans Docu-Archives." },
    { label: "OCR et recherche plein texte", href: "/ocr-recherche-plein-texte", text: "Comment les métadonnées et le texte des documents servent à retrouver l'information." },
    { label: "Questions fréquentes", href: "/faq", text: "Les réponses aux questions les plus posées sur DocuPro." },
  ],
  cta: {
    title: "Mettez votre plan de classement en pratique",
    text: "Présentez-nous votre organisation : nous vous montrons comment la paramétrer dans DocuPro. Consultez aussi les [Tarifs](/tarifs) ou [contactez-nous](/contact).",
  },
};

/* ------------------------------------------------------------------ Article 3 : numérisation par lot avec QR */

const numerisationQr: Guide = {
  slug: "numeriser-par-lot-qr-bonnes-pratiques",
  metaTitle: "Numériser par lot et intercalaires QR : bonnes pratiques",
  metaDescription:
    "Préparer, numériser, indexer et valider un lot de PDF, avec des intercalaires QR comme repères papier : étapes, contrôles et erreurs courantes.",
  h1: "Numériser par lot : de la préparation à la validation, avec des intercalaires QR comme repères",
  eyebrow: "Guide numérisation",
  summary:
    "Les bonnes pratiques pour numériser un lot : préparation du papier, repères par intercalaires QR, scan, indexation et validation.",
  intro:
    "Numériser des documents un par un est lent et source d'erreurs. Le traitement par lot permet de scanner une pile entière d'un seul geste : l'application fusionne les PDF du lot en un seul document, que vous indexez ensuite à la main. Les feuilles intercalaires à QR code, que l'on génère et imprime, restent de précieux repères papier pour trier et contrôler la pile. La qualité du résultat dépend surtout de la préparation en amont. Ce guide suit le déroulement complet : préparer, numériser, indexer et valider. Pour la présentation de la fonction, voyez la page [numérisation par intercalaires QR](/numerisation-par-qr-intercalaires).",
  published: "2026-12-21",
  updated: "2026-12-21",
  sections: [
    {
      id: "comprendre-le-principe",
      title: "Comprendre le principe",
      blocks: [
        {
          type: "p",
          text: "Dans Docu-Archives, vous générez des feuilles A4 portant un QR code. Chaque feuille correspond à un élément : un type de document, une entrée du plan de classement, un dossier ou une géolocalisation. Un séparateur vierge est aussi possible. Les feuilles sont produites sous forme de PDF, à imprimer.",
        },
        {
          type: "p",
          text: "Vous glissez ces intercalaires dans la pile de documents papier pour repérer où commence chaque série, puis vous numérisez le tout. À l'envoi, l'écran d'acquisition travaille sans intercalaire : les QR codes ne sont pas lus, tous les PDF du lot sont fusionnés en un seul document, sans OCR ni découpage. Vous indexez ensuite ce document manuellement.",
        },
        {
          type: "note",
          text: "L'écran d'acquisition par lot fonctionne toujours sans intercalaire. Le mode avec lecture des QR codes et OCR existe côté serveur, mais il n'est pas proposé à l'écran. Les intercalaires servent donc de repères papier, et l'outil gratuit « intercalaires QR » (page /outils/intercalaires-qr) permet de les générer.",
        },
      ],
    },
    {
      id: "preparer-le-papier",
      title: "Préparer les documents avant le scan",
      blocks: [
        {
          type: "p",
          text: "Une bonne préparation évite de nombreuses corrections après coup. C'est l'étape la plus négligée, et la plus rentable.",
        },
        {
          type: "ol",
          items: [
            { title: "Triez par type et par dossier.", text: "Regroupez les documents de même nature : l'intercalaire d'un type s'applique alors à toute une série." },
            { title: "Retirez les agrafes et les trombones.", text: "Ils bloquent le chargeur et abîment les feuilles." },
            { title: "Dépliez, lissez, réparez.", text: "Les pages froissées ou déchirées passent mal et se lisent mal, y compris pour un éventuel texte OCR." },
            { title: "Repérez les formats particuliers.", text: "Pages petites, papiers fins, recto verso, annexes : traitez-les à part ou signalez-les." },
            { title: "Imprimez les intercalaires.", text: "Générez les feuilles utiles, imprimez-les sur du papier ordinaire et gardez-en un stock par type fréquent." },
            { title: "Placez chaque intercalaire en tête de série.", text: "Vérifiez qu'il est bien orienté, propre et non plié." },
          ],
        },
      ],
    },
    {
      id: "numeriser",
      title: "Numériser avec un réglage constant",
      blocks: [
        {
          type: "p",
          text: "Choisissez un réglage et gardez-le pour tout un chantier. Une résolution suffisante pour que le texte reste lisible, un format PDF, et le mode couleur ou niveaux de gris selon l'usage. Évitez de changer de paramètres entre deux lots : la lisibilité des documents devient inégale.",
        },
        { type: "h3", text: "Deux manières d'envoyer les fichiers" },
        {
          type: "ul",
          items: [
            { title: "Téléversement.", text: "Vous déposez les PDF numérisés dans l'assistant d'acquisition. Les gros fichiers sont envoyés par tronçons." },
            { title: "Agent de numérisation.", text: "Un service optionnel, installé sur le poste de scan, surveille un dossier et envoie les fichiers à l'application. Il convient aux numérisations répétées." },
          ],
        },
        {
          type: "p",
          text: "Faites un petit lot d'essai avant de lancer la pile entière : trois ou quatre documents suffisent pour vérifier la lisibilité.",
        },
      ],
    },
    {
      id: "assistant-et-ocr",
      title: "Suivre l'assistant en quatre étapes",
      blocks: [
        {
          type: "p",
          text: "L'acquisition par lot se déroule en quatre étapes : destination, fichiers, traitement et indexation. L'écran travaille sans intercalaire. À chacune correspond un contrôle simple.",
        },
        {
          type: "table",
          caption: "Les quatre étapes de l'acquisition par lot",
          head: ["Étape", "Ce que vous faites", "Ce que vous contrôlez"],
          rows: [
            ["Destination", "Vous choisissez la destination du lot", "Que la destination correspond bien au contenu du lot"],
            ["Fichiers", "Vous téléversez les PDF numérisés", "Que tous les fichiers du lot sont présents et complets"],
            ["Traitement", "L'application fusionne tous les PDF du lot en un seul document, sans OCR ni découpage", "Que le document obtenu contient bien toutes les pages attendues"],
            ["Indexation", "Vous complétez et validez les champs de chaque document", "Que les champs sont exacts avant validation"],
          ],
        },
        {
          type: "p",
          text: "Si le traitement d'un lot ne donne pas le résultat attendu, par exemple après un problème de scan corrigé, vous pouvez relancer le traitement. La recherche affiche le « texte OCR » lorsqu'il existe : voir la page [OCR et recherche plein texte](/ocr-recherche-plein-texte).",
        },
      ],
    },
    {
      id: "indexer-et-valider",
      title: "Indexer et valider",
      blocks: [
        {
          type: "p",
          text: "À l'étape d'indexation, l'écran affiche la visionneuse PDF et les champs de métadonnées générés selon le type de document. Le type, le dossier, le plan de classement et la confidentialité sont préremplis à partir du paramétrage du type ; vous pouvez les modifier.",
        },
        {
          type: "ul",
          items: [
            { title: "Champs communs.", text: "Utilisez l'option « appliquer les champs communs à tous les documents » quand plusieurs documents partagent une même valeur, par exemple un service ou un dossier." },
            { title: "Contrôle visuel.", text: "Comparez chaque champ avec le document affiché. L'indexation est manuelle : rien ne dispense de vérifier." },
            { title: "Validation.", text: "Vous validez un document à la fois, ou tout le lot quand vous êtes sûr de vous." },
          ],
        },
        {
          type: "note",
          text: "Validez par petits blocs au début. Une erreur de type ou de dossier se corrige plus facilement avant la validation de tout le lot.",
        },
      ],
    },
    {
      id: "erreurs-courantes",
      title: "Les erreurs courantes",
      blocks: [
        {
          type: "ul",
          items: [
            { title: "Intercalaire plié ou mal imprimé.", text: "Le repère devient illisible et vous perdez la limite entre deux séries. Imprimez nets, remplacez les feuilles abîmées." },
            { title: "Lot mélangé.", text: "Des types différents sans repère entre eux sont indexés avec le mauvais type. Un intercalaire par changement de type, comme repère papier, évite cette erreur." },
            { title: "Scan de mauvaise qualité.", text: "Un texte flou ou une page de travers dégrade la lisibilité et la recherche. Contrôlez les premières pages." },
            { title: "Pas de lot d'essai.", text: "Découvrir un problème au dixième carton coûte cher. Testez petit." },
            { title: "Valider sans lire.", text: "Une erreur validée se retrouve ensuite dans la recherche. Prenez le temps de relire les champs importants." },
          ],
        },
        {
          type: "p",
          text: "Pensez à structurer le plan de classement avant de lancer la numérisation : notre guide sur le [plan de classement et les métadonnées](/guides/plan-de-classement-et-metadonnees) explique comment faire. Vous pouvez aussi [contactez-nous](/contact) pour cadrer un premier chantier de numérisation.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Faut-il des intercalaires pour numériser par lot ?",
      a: "Non. L'écran d'acquisition travaille toujours sans intercalaire : tous les PDF d'un lot sont fusionnés en un seul document, sans OCR ni découpage, puis indexés manuellement. Les intercalaires restent des repères papier utiles pour trier la pile.",
    },
    {
      q: "Que représente un intercalaire QR ?",
      a: "Une feuille A4 générée par l'application, qui correspond à un élément : un type de document, un élément du plan de classement, un dossier ou une géolocalisation. Un séparateur vierge est aussi disponible.",
    },
    {
      q: "Les gros fichiers posent-ils problème ?",
      a: "Les PDF volumineux sont envoyés par tronçons, ce qui limite les échecs sur une connexion moyenne. Pour des numérisations régulières, l'agent de numérisation envoie les fichiers depuis le poste de scan.",
    },
    {
      q: "L'OCR est-il fiable à cent pour cent ?",
      a: "Non, aucune reconnaissance de texte ne l'est, et l'acquisition par lot ne lance pas d'OCR à l'écran. Quand un texte OCR existe, la recherche l'affiche. L'indexation comporte une étape de contrôle visuel avant validation.",
    },
    {
      q: "Que faire si le traitement d'un lot échoue ou paraît incorrect ?",
      a: "Vérifiez d'abord la qualité du scan et l'ordre des pages. Vous pouvez ensuite relancer le traitement du lot depuis l'application.",
    },
  ],
  related: ["plan-de-classement-et-metadonnees", "calendrier-conservation-dua-sort-final"],
  productLinks: [
    { label: "Numérisation par intercalaires QR", href: "/numerisation-par-qr-intercalaires", text: "Les feuilles QR comme repères papier, l'assistant en quatre étapes et l'agent de numérisation." },
    { label: "OCR et recherche plein texte", href: "/ocr-recherche-plein-texte", text: "Retrouver un document par son contenu, texte OCR compris lorsqu'il existe." },
    { label: "Tarifs", href: "/tarifs", text: "Les conditions pour équiper votre organisation." },
  ],
  cta: {
    title: "Cadrez votre premier lot de numérisation",
    text: "Décrivez-nous vos documents et votre poste de scan : nous vous montrons le déroulement dans DocuPro. [Contactez-nous](/contact).",
  },
};

/* ------------------------------------------------------------------ Article 4 : règles de conservation */

const conservation: Guide = {
  slug: "calendrier-conservation-dua-sort-final",
  metaTitle: "Règles de conservation : DUA, sort final et épuration",
  metaDescription:
    "Définir ses règles de conservation : durée d'utilité administrative (DUA), sort final, mode de destruction et épuration. Méthode et points de vigilance.",
  h1: "Définir ses règles de conservation : DUA, sort final, destruction et épuration",
  eyebrow: "Guide conservation",
  summary:
    "DUA, sort final, mode de destruction, épuration : comment définir des règles de conservation par type de document et les appliquer dans la durée.",
  intro:
    "Conserver tout, toujours, coûte de la place et expose des informations devenues inutiles ; détruire trop tôt peut priver l'organisation de pièces dont elle a encore besoin. Les règles de conservation fixent, pour chaque type de document, combien de temps on le garde et ce qu'il devient ensuite. Ce guide explique les notions, la démarche pour les définir et la façon de les appliquer. Les durées elles-mêmes relèvent de votre organisation, et non d'un outil.",
  published: "2026-12-21",
  updated: "2026-12-21",
  sections: [
    {
      id: "notions",
      title: "Les notions à connaître",
      blocks: [
        {
          type: "p",
          text: "Quatre termes reviennent dans toute règle de conservation. Les employer au même sens dans toute l'organisation évite bien des malentendus.",
        },
        {
          type: "table",
          caption: "Vocabulaire de la conservation",
          head: ["Terme", "Définition", "Exemple de question"],
          rows: [
            ["Durée d'utilité administrative (DUA)", "Période pendant laquelle l'organisation a besoin du document pour son activité", "Combien de temps ce document sert-il encore au service ?"],
            ["Sort final", "Ce qui arrive au document à la fin de la DUA", "Faut-il le détruire, le conserver ou l'archiver durablement ?"],
            ["Mode de destruction", "La façon dont on détruit les documents voués à l'élimination", "Déchiquetage, effacement, autre procédé ?"],
            ["Épuration", "L'opération qui change l'état documentaire d'un document arrivé en fin de DUA", "Quels documents sont à épurer maintenant ?"],
          ],
        },
        {
          type: "note",
          text: "Dans DocuPro, l'épuration change l'état documentaire d'un document. Ce n'est pas la destruction physique du papier ou du fichier d'origine : cette étape reste une décision et une opération à organiser séparément.",
        },
      ],
    },
    {
      id: "demarche",
      title: "Une démarche en cinq étapes",
      blocks: [
        {
          type: "p",
          text: "Les règles se définissent type de document par type de document, avec les personnes qui connaissent les documents et leurs obligations.",
        },
        {
          type: "ol",
          items: [
            { title: "Inventoriez les types de document.", text: "Partez de votre plan de classement : un guide dédié explique comment le construire, voir [plan de classement et métadonnées](/guides/plan-de-classement-et-metadonnees)." },
            { title: "Identifiez les obligations.", text: "Pour chaque type, demandez à votre service juridique et à votre responsable des archives quelles obligations s'appliquent à votre contexte." },
            { title: "Fixez la DUA.", text: "Retenez la période pendant laquelle le service a réellement besoin du document. Elle peut être plus courte que l'obligation de conserver." },
            { title: "Choisissez le sort final.", text: "Destruction, conservation définitive ou tri : décidez, pour chaque type, ce qui se passe à la fin de la DUA." },
            { title: "Précisez le mode de destruction.", text: "Indiquez comment les documents voués à la destruction seront détruits, y compris pour les supports numériques." },
          ],
        },
        {
          type: "p",
          text: "Faites valider le résultat par la direction avant de l'appliquer. Une règle non validée sera contestée le jour où quelqu'un voudra détruire un document.",
        },
      ],
    },
    {
      id: "parametrer",
      title: "Paramétrer les règles dans l'outil",
      blocks: [
        {
          type: "p",
          text: "Dans Docu-Archives, la règle de conservation se définit par type de document : conformité, durée d'utilité administrative, sort final et mode de destruction. Les sorts finaux et les modes de destruction sont eux-mêmes des listes que vous paramétrez, pour employer votre propre vocabulaire.",
        },
        {
          type: "ul",
          items: [
            { title: "Une règle par type.", text: "Tous les documents d'un même type suivent la même règle. C'est une raison de plus de bien définir les types." },
            { title: "Des listes à vous.", text: "Créez les sorts finaux et les modes de destruction que votre organisation utilise vraiment." },
            { title: "La règle visible sur la fiche.", text: "La fiche d'un document présente son cycle de vie, ce qui permet de savoir à tout moment où il en est." },
          ],
        },
        {
          type: "p",
          text: "La page [DUA, sort final, épuration](/duree-utilite-administrative-sort-final) présente ces écrans.",
        },
      ],
    },
    {
      id: "appliquer",
      title: "Appliquer les règles : l'écran des DUA expirés",
      blocks: [
        {
          type: "p",
          text: "Une règle ne vaut que si on l'applique régulièrement. L'écran « DUA expirés » liste les documents dont la durée d'utilité administrative est atteinte. Vous pouvez en sélectionner plusieurs et les déclarer « épurés ». Ils apparaissent ensuite dans l'écran « Documents épurés ».",
        },
        {
          type: "h3",
          text: "Avant de déclarer des documents épurés",
        },
        {
          type: "ol",
          items: [
            "Relisez la liste avec le responsable des documents concernés.",
            "Vérifiez qu'aucun document n'est visé par une demande en cours, un contrôle ou un litige.",
            "Contrôlez le sort final de chaque type : tous les documents en fin de DUA ne sont pas voués à la destruction.",
            "Gardez une trace de la décision : qui a validé, quand, pour quel lot.",
            "Organisez ensuite la destruction physique ou numérique selon le mode prévu.",
          ],
        },
        {
          type: "p",
          text: "Les documents déjà sortis, épurés ou gelés ne sont pas proposés au [prêt et à la communication](/pret-communication-documents-archives), ce qui évite de communiquer un document qui n'a plus sa place dans le fonds actif.",
        },
      ],
    },
    {
      id: "erreurs-courantes",
      title: "Erreurs courantes et bonnes habitudes",
      blocks: [
        {
          type: "ul",
          items: [
            { title: "Confondre épuration et destruction.", text: "Déclarer un document épuré change son état ; cela ne détruit pas à lui seul le papier d'origine." },
            { title: "Attendre pour tout traiter.", text: "Laisser s'accumuler les DUA expirés rend l'opération lourde. Prévoyez un passage régulier." },
            { title: "Une durée unique pour tout.", text: "Appliquer la même durée à tous les types néglige les besoins réels du service." },
            { title: "Oublier les droits d'accès.", text: "Un document en fin de DUA reste soumis à ses droits tant qu'il existe. Gardez-les à jour." },
            { title: "Décider seul.", text: "Associez toujours le responsable des archives, le service concerné et le service juridique." },
          ],
        },
        {
          type: "p",
          text: "Pour comparer vos besoins avec une solution, relisez le guide pour [choisir une GED](/guides/choisir-une-ged-criteres). Les conditions d'accès à DocuPro figurent sur la page [Tarifs](/tarifs).",
        },
      ],
    },
  ],
  disclaimer:
    "Ce guide est informatif. Les durées de conservation, les sorts finaux et les modes de destruction dépendent de votre contexte et de vos obligations : faites-les valider par votre responsable des archives et par votre service juridique avant de les appliquer.",
  faq: [
    {
      q: "Quelle est la différence entre la DUA et le délai légal de conservation ?",
      a: "La DUA correspond au besoin de l'organisation pour son activité. Une obligation de conserver peut être plus longue. Votre service juridique vous indique ce qui s'applique à vos documents ; ce guide ne fixe aucun délai.",
    },
    {
      q: "Que se passe-t-il quand une DUA arrive à échéance ?",
      a: "Le document apparaît dans l'écran « DUA expirés ». Une personne habilitée peut alors le déclarer « épuré » après vérification. Le sort final prévu pour son type indique ensuite la suite à donner.",
    },
    {
      q: "Épurer un document, est-ce le détruire ?",
      a: "Non. Dans DocuPro, l'épuration change l'état documentaire. La destruction physique ou numérique se décide et s'organise séparément, selon le mode de destruction prévu.",
    },
    {
      q: "Peut-on définir une règle différente pour chaque type de document ?",
      a: "Oui. La règle de conservation se paramètre par type de document : conformité, DUA, sort final et mode de destruction.",
    },
    {
      q: "Qui doit valider les règles de conservation ?",
      a: "Le responsable des archives, la direction et le service juridique. L'outil applique vos règles, mais il ne les décide pas.",
    },
  ],
  related: ["plan-de-classement-et-metadonnees", "organiser-le-bureau-d-ordre-courrier"],
  productLinks: [
    { label: "DUA, sort final, épuration", href: "/duree-utilite-administrative-sort-final", text: "Les règles de conservation par type et les écrans « DUA expirés » et « Documents épurés »." },
    { label: "Prêt et communication", href: "/pret-communication-documents-archives", text: "Ce qui se passe quand un document sort du fonds, et ce qui n'est pas proposé." },
    { label: "Tarifs", href: "/tarifs", text: "Les conditions pour équiper votre organisation." },
  ],
  cta: {
    title: "Appliquez vos règles de conservation dans DocuPro",
    text: "Présentez-nous votre situation : nous vous montrons le paramétrage et le suivi des DUA. [Contactez-nous](/contact).",
  },
};

/* ------------------------------------------------------------------ Article 5 : bureau d'ordre */

const bureauDOrdre: Guide = {
  slug: "organiser-le-bureau-d-ordre-courrier",
  metaTitle: "Organiser le bureau d'ordre : circuit du courrier",
  metaDescription:
    "Organiser le circuit du courrier arrivée et départ : enregistrement, imputation, parapheur, échéances et décharge. Étapes, rôles et erreurs à éviter.",
  h1: "Organiser le circuit du courrier arrivée et départ",
  eyebrow: "Guide bureau d'ordre",
  summary:
    "Enregistrement, imputation, parapheur, échéances et décharge : les étapes d'un circuit du courrier clair, avec des rôles définis et un suivi des retards.",
  intro:
    "Le courrier est le point d'entrée de l'activité d'une administration : une lettre égarée ou traitée trop tard a des conséquences concrètes. Un bon bureau d'ordre repose sur un circuit simple, que chacun connaît, avec un responsable à chaque étape. Ce guide décrit ce circuit pour le courrier arrivée et départ, de l'enregistrement à la décharge, et indique comment le suivre dans [Docu-Courriers](/gestion-courrier-bureau-ordre).",
  published: "2026-12-21",
  updated: "2026-12-21",
  sections: [
    {
      id: "vue-densemble",
      title: "Le circuit en un coup d'œil",
      blocks: [
        {
          type: "p",
          text: "Que le courrier soit arrivée ou départ, il passe par les mêmes grandes étapes. Les nommer permet de répartir les rôles.",
        },
        {
          type: "ol",
          items: [
            { title: "Enregistrer.", text: "Chaque courrier reçoit un numéro et ses informations essentielles." },
            { title: "Imputer.", text: "On confie le courrier à la personne ou au service qui doit le traiter." },
            { title: "Traiter.", text: "L'agent rédige la réponse, donne son avis ou classe le dossier." },
            { title: "Faire valider.", text: "Selon le circuit défini par votre organisation, le courrier est validé avant de poursuivre (validation, parapheur)." },
            { title: "Décharger.", text: "On conserve la preuve de remise : la décharge signée." },
            { title: "Archiver.", text: "Le courrier traité rejoint le fonds, où il reste retrouvable." },
          ],
        },
      ],
    },
    {
      id: "enregistrer",
      title: "Enregistrer le courrier",
      blocks: [
        {
          type: "p",
          text: "L'enregistrement est l'acte qui fait exister le courrier dans le circuit. Une saisie soignée à ce moment évite des corrections à chaque étape suivante.",
        },
        {
          type: "ul",
          items: [
            { title: "Numéro d'enregistrement.", text: "Dans Docu-Courriers, il est pré-calculé ; pour le courrier de départ, la numérotation se fait par type." },
            { title: "Correspondant.", text: "Indiquez l'entité externe ou la personne qui écrit ou à qui l'on écrit." },
            { title: "Destinataires.", text: "Un destinataire principal et, si besoin, des destinataires en copie." },
            { title: "Pièce jointe.", text: "Le courrier numérisé est joint à l'enregistrement." },
            { title: "Description.", text: "Un objet clair en une phrase, que l'on comprend sans ouvrir la pièce jointe." },
          ],
        },
        {
          type: "p",
          text: "Les documents numérisés arrivent dans une file, alimentée par l'agent de numérisation ou par un dépôt manuel (PDF, JPG, PNG, TIFF). Il suffit ensuite de choisir « Enregistrer ». Une extraction par intelligence artificielle, optionnelle, peut préremplir certains champs à partir du scan : les champs préremplis sont signalés, jamais inventés, et restent à vérifier par l'agent.",
        },
      ],
    },
    {
      id: "imputer",
      title: "Imputer et traiter",
      blocks: [
        {
          type: "p",
          text: "Imputer, c'est décider qui fait quoi. Une imputation précise un rôle, un acteur et un type d'imputation. Les types sont paramétrables ; certains sont des types système : validation, pour suivi, en copie.",
        },
        {
          type: "table",
          caption: "Les files de travail du courrier arrivée",
          head: ["File", "Qui la consulte", "À quoi elle sert"],
          rows: [
            ["Courriers arrivés", "Le destinataire principal", "Contrôler le courrier reçu avant de l'imputer"],
            ["Courriers imputés / parapheur", "Chaque agent, dans sa boîte de travail", "Traiter les courriers confiés pour traitement, réponse ou avis"],
            ["Suivi des courriers", "Les responsables", "Suivre les échéances et éditer la fiche d'imputation (export PDF)"],
          ],
        },
        {
          type: "p",
          text: "Chaque action est consignée dans un historique daté du courrier. Les statuts suivent l'avancement : rédaction, rédigé, déchargé, traité. Une fois le travail fait, la validation permet de marquer les courriers comme traités.",
        },
        {
          type: "note",
          text: "Règle pratique : une imputation sans acteur nommé n'est pas une imputation. Toujours désigner une personne, jamais seulement « le service ».",
        },
      ],
    },
    {
      id: "echeances",
      title: "Suivre les échéances",
      blocks: [
        {
          type: "p",
          text: "Un courrier non traité à temps est le premier motif de réclamation. Fixez une échéance dès l'imputation, puis suivez-la.",
        },
        {
          type: "ul",
          items: [
            { title: "Correspondants et objets types.", text: "Renseignez les correspondants externes et les objets courants, pour ne pas les ressaisir à chaque courrier." },
            { title: "Rappels automatiques.", text: "Des paliers d'alerte préviennent à l'approche de l'échéance, par notification dans l'application (la cloche) et par e-mail si le canal e-mail est configuré." },
            { title: "Tableau de bord.", text: "Il montre les retards, les délais, la charge par agent et par service, ainsi que la qualité de saisie." },
          ],
        },
        {
          type: "p",
          text: "Les pages [imputation et échéances](/imputation-echeances-courrier) et [tableaux de bord du courrier](/tableau-de-bord-courrier-suivi) détaillent ces écrans.",
        },
      ],
    },
    {
      id: "parapheur-et-decharge",
      title: "Parapheur et décharge",
      blocks: [
        {
          type: "p",
          text: "Le parapheur est la boîte de travail personnelle où l'on retrouve les courriers confiés pour traitement, réponse ou avis. Il ne s'agit pas d'une signature électronique. Voir [parapheur et circuit de validation](/parapheur-electronique-circuit-validation).",
        },
        { type: "h3", text: "La décharge" },
        {
          type: "p",
          text: "La décharge est la preuve que le destinataire a reçu le courrier. On numérise la décharge signée et on l'intègre : elle est rattachée au courrier de départ, qui passe alors à l'état « déchargé », puis est archivé.",
        },
        {
          type: "ol",
          items: [
            "Faire signer la décharge à la remise du courrier de départ.",
            "La numériser dès le retour.",
            "L'intégrer au courrier de départ concerné.",
            "Vérifier que le courrier est bien passé à l'état déchargé.",
          ],
        },
        {
          type: "p",
          text: "Le fonds de courriers traités et archivés reste interrogeable en plein texte, dans le sens arrivée, départ ou interne.",
        },
      ],
    },
    {
      id: "erreurs-courantes",
      title: "Erreurs courantes et bonnes habitudes",
      blocks: [
        {
          type: "ul",
          items: [
            { title: "Enregistrer tard.", text: "Un courrier non enregistré n'existe pas dans le circuit. Enregistrez le jour même." },
            { title: "Imputer au service sans personne.", text: "Sans acteur désigné, personne ne se sent responsable." },
            { title: "Saisie bâclée.", text: "Un correspondant mal écrit ou un objet vague rend la recherche inutile. Prévoyez des règles de saisie." },
            { title: "Oublier la décharge.", text: "Sans elle, rien ne prouve la remise. Faites-en une étape obligatoire." },
            { title: "Ne pas relire les champs préremplis.", text: "L'extraction aide, elle ne remplace pas la vérification." },
          ],
        },
        {
          type: "p",
          text: "Pour le classement du courrier traité, voyez le guide sur le [plan de classement](/guides/plan-de-classement-et-metadonnees), et pour la numérisation des courriers papier le guide sur la [numérisation par lot](/guides/numeriser-par-lot-qr-bonnes-pratiques). Les conditions d'accès figurent sur la page [Tarifs](/tarifs).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Quelle différence entre enregistrer et imputer un courrier ?",
      a: "Enregistrer, c'est créer le courrier dans le circuit avec son numéro et ses informations. Imputer, c'est le confier à une personne ou à un service pour traitement, réponse ou avis.",
    },
    {
      q: "Comment sont numérotés les courriers de départ ?",
      a: "Le numéro d'enregistrement est pré-calculé, et la numérotation des courriers de départ se fait par type.",
    },
    {
      q: "Le parapheur remplace-t-il une signature électronique ?",
      a: "Non. Le parapheur organise le circuit de validation et de traitement des courriers ; DocuPro ne propose pas de signature électronique.",
    },
    {
      q: "Comment être prévenu d'une échéance proche ?",
      a: "Des rappels automatiques sont envoyés par paliers d'alerte, dans l'application par la cloche de notifications, et par e-mail si le canal e-mail est configuré.",
    },
    {
      q: "À quoi sert l'intégration de la décharge ?",
      a: "Elle rattache le scan de la décharge signée au courrier de départ. Le courrier passe à l'état « déchargé », puis il est archivé.",
    },
  ],
  related: ["numeriser-par-lot-qr-bonnes-pratiques", "calendrier-conservation-dua-sort-final"],
  productLinks: [
    { label: "Gestion du courrier et bureau d'ordre", href: "/gestion-courrier-bureau-ordre", text: "Docu-Courriers : enregistrement, files de travail, décharge et recherche." },
    { label: "Imputation et échéances", href: "/imputation-echeances-courrier", text: "Les rôles, les types d'imputation, les rappels et la fiche d'imputation." },
    { label: "Parapheur et validation", href: "/parapheur-electronique-circuit-validation", text: "Le circuit de validation des courriers, sans signature électronique." },
  ],
  cta: {
    title: "Mettez de l'ordre dans votre courrier",
    text: "Décrivez-nous votre circuit actuel : nous vous montrons Docu-Courriers à l'œuvre. [Contactez-nous](/contact) ou consultez les [Tarifs](/tarifs).",
  },
};

/* ------------------------------------------------------------------ Accès */

export const guides: Guide[] = [choisirGed, planClassement, numerisationQr, conservation, bureauDOrdre];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
export const guideHref = (slug?: string) => (slug ? `/guides/${slug}` : "/guides");

/** Texte brut d'une chaîne qui contient des liens « [texte](/chemin) » */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");

const itemText = (item: GuideListItem) => (typeof item === "string" ? item : `${item.title} ${item.text}`);

const blockText = (b: GuideBlock): string[] => {
  switch (b.type) {
    case "p":
    case "h3":
    case "note":
      return [b.text];
    case "ul":
    case "ol":
      return b.items.map(itemText);
    case "table":
      return [...b.head, ...b.rows.flat()];
  }
};

/** Tout le texte visible de l'article (titre, introduction, sections, FAQ), pour compter les mots. */
export function guideText(g: Guide): string {
  return [
    g.h1,
    g.intro,
    ...g.sections.flatMap((s) => [s.title, ...s.blocks.flatMap(blockText)]),
    ...g.faq.flatMap((f) => [f.q, f.a]),
  ]
    .map(plain)
    .join(" ");
}

export const guideWordCount = (g: Guide) => guideText(g).split(/\s+/).filter(Boolean).length;

/** Temps de lecture en minutes (environ 200 mots par minute), 1 minute au minimum */
export const guideReadingMinutes = (g: Guide) => Math.max(1, Math.round(guideWordCount(g) / 200));

export { plain as guidePlain };

// Les titres de page doivent tenir dans l'affichage de Google : le build échoue sinon.
for (const g of guides) {
  if (g.metaTitle.length > 60) throw new Error(`Titre trop long (${g.metaTitle.length}) : ${g.slug}`);
  if (g.metaDescription.length > 160) throw new Error(`Meta description trop longue (${g.metaDescription.length}) : ${g.slug}`);
  for (const r of g.related) if (!guideBySlug(r)) throw new Error(`Guide lié inconnu : ${r} (dans ${g.slug})`);
}
