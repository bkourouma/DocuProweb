import type { Metadata } from "next";
import { alternates, localizeHref, ogLocale, type Locale } from "./i18n";
import { SITE_URL } from "./site";

// Catalogue des outils gratuits (page /outils, section d'accueil, liens « autres outils »).
// Chaque texte existe en français et en anglais ; les slugs restent en français dans les deux langues.
// Les questions fréquentes (`faq`) sont affichées sur la page par ToolShell ET reprises dans les données
// structurées FAQPage : un seul texte, donc jamais de balisage sans contenu visible.

export type FaqItem = { q: string; a: string };

export type ToolMeta = {
  slug: string;
  category: string;
  /** Nom de l'outil (cartes, liens, fil d'Ariane) */
  title: string;
  /** Titre H1 de la page (par défaut, le nom de l'outil) */
  h1: string;
  short: string;
  /** Texte du bandeau de la page */
  description: string;
  /** Balise <title> : 60 caractères au plus, marque comprise */
  seoTitle: string;
  /** Balise meta description : 155 caractères au plus */
  seoDescription: string;
  /** Questions fréquentes affichées sur la page ET balisées FAQPage : ne jamais en ajouter une sans la montrer */
  faq: FaqItem[];
  /** Catégorie schema.org de l'application web */
  appCategory: "BusinessApplication";
  icon: "qr" | "hourglass" | "archive" | "mail" | "folder" | "storage";
  accent: string;
};

type Bilingual = { fr: string; en: string };
type ToolSource = Omit<ToolMeta, "category" | "title" | "h1" | "short" | "description" | "seoTitle" | "seoDescription" | "faq"> & {
  category: Bilingual;
  title: Bilingual;
  h1?: Bilingual;
  short: Bilingual;
  description: Bilingual;
  seoTitle: Bilingual;
  seoDescription?: Bilingual;
  faq: { q: Bilingual; a: Bilingual }[];
};

const sources: ToolSource[] = [
  {
    slug: "intercalaires-qr",
    category: { fr: "Organisation", en: "Organisation" },
    title: {
      fr: "Générateur de feuille d'intercalaires à QR",
      en: "QR divider sheet generator",
    },
    short: {
      fr: "Des intercalaires à QR code prêts à imprimer pour repérer et séparer vos dossiers et vos lots de papier.",
      en: "Print-ready QR dividers to mark and separate your files and batches of paper.",
    },
    description: {
      fr: "Choisissez un préfixe et une plage de numéros, vérifiez l'aperçu et téléchargez une feuille de séparateurs papier à QR code au format PDF. Gratuit, sans inscription, rien n'est enregistré.",
      en: "Choose a prefix and a number range, check the preview and download a sheet of paper QR code dividers as a PDF. Free, no sign-up, nothing is stored.",
    },
    seoTitle: {
      fr: "Intercalaires à QR code à imprimer : PDF gratuit",
      en: "Printable QR code divider sheets: free PDF",
    },
    seoDescription: {
      fr: "Générez gratuitement une feuille d'intercalaires à QR code en PDF pour repérer et trier vos dossiers et vos lots de papier. Sans inscription, dans votre navigateur.",
      en: "Generate a free PDF sheet of QR code dividers to mark and sort your paper files and batches. No sign-up, runs in your browser.",
    },
    faq: [
      {
        q: {
          fr: "À quoi servent des intercalaires à QR code ?",
          en: "What are QR code dividers for?",
        },
        a: {
          fr: "Ce sont des séparateurs papier glissés entre les dossiers ou les lots : ils marquent le début d'un nouvel ensemble et facilitent l'organisation, le tri et le repérage. Le QR code porte la référence de votre choix, lisible avec n'importe quelle application de lecture de QR.",
          en: "They are paper dividers slipped between files or batches: they mark the start of a new set and help with organising, sorting and locating. The QR code carries the reference of your choice, readable with any QR reader app.",
        },
      },
      {
        q: {
          fr: "Le générateur est-il gratuit, et faut-il créer un compte ?",
          en: "Is the generator free, and do I need an account?",
        },
        a: {
          fr: "Il est gratuit et sans inscription. Tout est calculé dans votre navigateur : aucune donnée n'est envoyée ni conservée. Vous téléchargez directement le PDF.",
          en: "It is free and needs no sign-up. Everything is computed in your browser: no data is sent or stored. You download the PDF straight away.",
        },
      },
      {
        q: {
          fr: "Que contient le QR code, et comment l'utiliser ?",
          en: "What does the QR code contain, and how do I use it?",
        },
        a: {
          fr: "Le contenu du QR est libre : par défaut la référence (préfixe et numéro), ou le modèle que vous définissez. Vous l'utilisez avec votre propre organisation. Imprimez toujours une feuille d'essai avant de produire un grand nombre d'intercalaires.",
          en: "The QR content is free: by default the reference (prefix and number), or the pattern you define. You use it with your own organisation. Always print a test sheet before producing a large number of dividers.",
        },
      },
    ],
    appCategory: "BusinessApplication",
    icon: "qr",
    accent: "#8B8BFF",
  },
  {
    slug: "duree-utilite-administrative",
    category: { fr: "Cycle de vie", en: "Lifecycle" },
    title: {
      fr: "Calculateur de durée d'utilité administrative et d'échéance de sort final",
      en: "Administrative retention period and final disposition date calculator",
    },
    h1: {
      fr: "Calculateur de durée d'utilité administrative et d'échéance de sort final",
      en: "Administrative retention period and final disposition date calculator",
    },
    short: {
      fr: "Calculez l'échéance de conservation à partir d'une date de départ et d'une durée que vous fixez.",
      en: "Compute the retention deadline from a start date and a period you set.",
    },
    description: {
      fr: "Indiquez la date de départ, la durée de conservation et le sort final prévu par votre propre règle : l'outil calcule la date d'échéance. Gratuit, sans inscription, rien n'est enregistré.",
      en: "Enter the start date, the retention period and the final disposition set by your own rule: the tool computes the due date. Free, no sign-up, nothing is stored.",
    },
    seoTitle: {
      fr: "Calcul d'échéance de conservation et de sort final : gratuit",
      en: "Retention deadline and final disposition calculator: free",
    },
    seoDescription: {
      fr: "Calculez une échéance de conservation et de sort final à partir de la date de départ et de la durée que vous paramétrez. Gratuit, dans votre navigateur.",
      en: "Compute a retention and final disposition deadline from the start date and the period you set. Free, runs in your browser.",
    },
    faq: [
      {
        q: {
          fr: "Quelle durée de conservation faut-il saisir ?",
          en: "Which retention period should I enter?",
        },
        a: {
          fr: "L'outil n'impose aucune durée : c'est vous qui la saisissez, d'après votre calendrier de conservation, vos règles internes ou les textes qui s'appliquent à votre organisation. Pour une obligation légale précise, rapprochez-vous de votre service juridique ou de vos archives.",
          en: "The tool imposes no period: you enter it, based on your retention schedule, your internal rules or the texts that apply to your organisation. For a specific legal obligation, check with your legal or records team.",
        },
      },
      {
        q: {
          fr: "Comment l'échéance est-elle calculée ?",
          en: "How is the deadline computed?",
        },
        a: {
          fr: "Le calcul est affiché : date de départ, plus la durée saisie, donne la date d'échéance, à laquelle s'applique le sort final que vous avez choisi. Vous pouvez modifier chaque paramètre et voir le résultat changer immédiatement.",
          en: "The calculation is shown: the start date plus the period you entered gives the due date, to which the final disposition you chose applies. You can change any parameter and see the result update at once.",
        },
      },
      {
        q: {
          fr: "Mes données sont-elles envoyées quelque part ?",
          en: "Is my data sent anywhere?",
        },
        a: {
          fr: "Non. Le calcul est fait dans votre navigateur et rien n'est enregistré. Si vous fermez la page, les valeurs saisies disparaissent.",
          en: "No. The calculation runs in your browser and nothing is saved. If you close the page, the values you entered are gone.",
        },
      },
    ],
    appCategory: "BusinessApplication",
    icon: "hourglass",
    accent: "#FACC15",
  },
  {
    slug: "bordereau-versement-elimination",
    category: { fr: "Archivage", en: "Archiving" },
    title: {
      fr: "Générateur de bordereau de versement / d'élimination",
      en: "Transfer / disposal slip generator",
    },
    short: {
      fr: "Un bordereau PDF à signer pour accompagner un versement ou une élimination de documents.",
      en: "A signable PDF slip to accompany a transfer or disposal of records.",
    },
    description: {
      fr: "Renseignez les services concernés et la liste des documents, vérifiez l'aperçu et téléchargez le bordereau au format PDF. Gratuit, sans inscription, rien n'est enregistré.",
      en: "Enter the offices involved and the list of records, check the preview and download the slip as a PDF. Free, no sign-up, nothing is stored.",
    },
    seoTitle: {
      fr: "Bordereau de versement et d'élimination : modèle PDF gratuit",
      en: "Records transfer and disposal slip: free PDF template",
    },
    seoDescription: {
      fr: "Générez un bordereau de versement ou d'élimination d'archives en PDF : services, liste des documents, signatures. Gratuit, sans inscription.",
      en: "Generate a records transfer or disposal slip as a PDF: offices, list of records, signatures. Free, no sign-up.",
    },
    faq: [
      {
        q: {
          fr: "Quelle différence entre un versement et une élimination ?",
          en: "What is the difference between a transfer and a disposal?",
        },
        a: {
          fr: "Un versement déplace des documents d'un service vers un autre lieu de conservation, par exemple vers les archives. Une élimination détruit des documents arrivés au terme de leur durée de conservation. Dans les deux cas, un bordereau garde la trace de ce qui a été remis ou détruit.",
          en: "A transfer moves records from one office to another place of custody, for example to the archives. A disposal destroys records that have reached the end of their retention period. In both cases, a slip keeps a record of what was handed over or destroyed.",
        },
      },
      {
        q: {
          fr: "Ce bordereau a-t-il une valeur réglementaire ?",
          en: "Does this slip have regulatory value?",
        },
        a: {
          fr: "Le modèle est un support de travail : il ne remplace pas la procédure ni le formulaire que votre organisation ou votre autorité de tutelle peut exiger. Vérifiez les règles qui s'appliquent à vous avant de procéder à une élimination.",
          en: "The template is a working aid: it does not replace the procedure or form that your organisation or supervising authority may require. Check the rules that apply to you before carrying out any disposal.",
        },
      },
      {
        q: {
          fr: "Le générateur est-il gratuit, et faut-il créer un compte ?",
          en: "Is the generator free, and do I need an account?",
        },
        a: {
          fr: "Il est gratuit et sans inscription. Tout est calculé dans votre navigateur : aucune donnée n'est envoyée ni conservée. Vous téléchargez directement le PDF.",
          en: "It is free and needs no sign-up. Everything is computed in your browser: no data is sent or stored. You download the PDF straight away.",
        },
      },
    ],
    appCategory: "BusinessApplication",
    icon: "archive",
    accent: "#34D399",
  },
  {
    slug: "accuse-reception-courrier",
    category: { fr: "Courrier", en: "Mail" },
    title: {
      fr: "Accusé de réception de courrier",
      en: "Mail acknowledgement of receipt",
    },
    short: {
      fr: "Un accusé de réception PDF pour confirmer qu'un courrier ou un document a bien été reçu.",
      en: "A PDF acknowledgement confirming that a letter or document was received.",
    },
    description: {
      fr: "Renseignez l'expéditeur, le destinataire et l'objet du courrier, vérifiez l'aperçu et téléchargez l'accusé de réception au format PDF. Gratuit, sans inscription, rien n'est enregistré.",
      en: "Enter the sender, the recipient and the subject of the letter, check the preview and download the acknowledgement as a PDF. Free, no sign-up, nothing is stored.",
    },
    seoTitle: {
      fr: "Accusé de réception de courrier : modèle PDF gratuit",
      en: "Mail acknowledgement of receipt: free PDF generator",
    },
    seoDescription: {
      fr: "Générez un accusé de réception de courrier en PDF : expéditeur, destinataire, objet, date de réception. Gratuit, sans inscription, dans votre navigateur.",
      en: "Generate a mail acknowledgement of receipt as a PDF: sender, recipient, subject, date received. Free, no sign-up, in your browser.",
    },
    faq: [
      {
        q: {
          fr: "À quoi sert un accusé de réception de courrier ?",
          en: "What is a mail acknowledgement of receipt for?",
        },
        a: {
          fr: "Il confirme à l'expéditeur que son courrier est arrivé, à telle date, chez tel destinataire. Il sert de preuve de dépôt ou de réception dans les échanges entre services ou avec des tiers.",
          en: "It confirms to the sender that their letter arrived, on a given date, with a given recipient. It serves as proof of delivery or receipt in exchanges between offices or with third parties.",
        },
      },
      {
        q: {
          fr: "L'accusé de réception vaut-il acceptation du contenu ?",
          en: "Does the acknowledgement mean the content is accepted?",
        },
        a: {
          fr: "Non, il atteste seulement la réception et ne dit rien de la suite donnée au courrier.",
          en: "No, it only attests receipt and states nothing about the follow-up given to the letter.",
        },
      },
      {
        q: {
          fr: "Le générateur est-il gratuit, et faut-il créer un compte ?",
          en: "Is the generator free, and do I need an account?",
        },
        a: {
          fr: "Il est gratuit et sans inscription. Tout est calculé dans votre navigateur : aucune donnée n'est envoyée ni conservée. Vous téléchargez directement le PDF.",
          en: "It is free and needs no sign-up. Everything is computed in your browser: no data is sent or stored. You download the PDF straight away.",
        },
      },
    ],
    appCategory: "BusinessApplication",
    icon: "mail",
    accent: "#38BDF8",
  },
  {
    slug: "nomenclature-plan-classement",
    category: { fr: "Classement", en: "Filing" },
    title: {
      fr: "Plan de classement et nomenclature de nommage de fichiers",
      en: "Filing plan and file naming convention",
    },
    short: {
      fr: "Construisez un plan de classement et une règle de nommage de fichiers, avec des exemples en direct.",
      en: "Build a filing plan and a file naming rule, with live examples.",
    },
    description: {
      fr: "Définissez vos rubriques et les éléments du nom de fichier, voyez des exemples se construire en direct et téléchargez le résultat. Gratuit, sans inscription, rien n'est enregistré.",
      en: "Define your headings and the parts of the file name, see examples build up live and download the result. Free, no sign-up, nothing is stored.",
    },
    seoTitle: {
      fr: "Plan de classement et nommage de fichiers : outil gratuit",
      en: "Filing plan and file naming convention: free tool",
    },
    seoDescription: {
      fr: "Créez un plan de classement et une règle de nommage de fichiers cohérents, avec exemples en direct. Gratuit, sans inscription, dans votre navigateur.",
      en: "Create a consistent filing plan and file naming convention, with live examples. Free, no sign-up, runs in your browser.",
    },
    faq: [
      {
        q: {
          fr: "Pourquoi normaliser le nom des fichiers ?",
          en: "Why standardise file names?",
        },
        a: {
          fr: "Des noms construits de la même façon se trient, se retrouvent et s'échangent plus facilement. Une règle partagée évite que chacun invente sa propre manière de nommer.",
          en: "Names built the same way are easier to sort, find and share. A shared rule stops everyone from inventing their own way of naming.",
        },
      },
      {
        q: {
          fr: "Le plan proposé est-il un modèle officiel ?",
          en: "Is the proposed plan an official model?",
        },
        a: {
          fr: "Non. Vous définissez vous-même vos rubriques et vos éléments de nom : l'outil ne fait que les assembler et les présenter. Adaptez le résultat à votre organisation et validez-le avec les personnes concernées.",
          en: "No. You define your own headings and name parts: the tool only assembles and presents them. Adapt the result to your organisation and validate it with the people concerned.",
        },
      },
      {
        q: {
          fr: "Mes données sont-elles envoyées quelque part ?",
          en: "Is my data sent anywhere?",
        },
        a: {
          fr: "Non. Tout est calculé dans votre navigateur et rien n'est enregistré. Si vous fermez la page, vos saisies disparaissent : téléchargez le résultat avant de partir.",
          en: "No. Everything runs in your browser and nothing is saved. If you close the page, your entries are gone: download the result before leaving.",
        },
      },
    ],
    appCategory: "BusinessApplication",
    icon: "folder",
    accent: "#F472B6",
  },
  {
    slug: "volumetrie-numerisation",
    category: { fr: "Numérisation", en: "Digitisation" },
    title: {
      fr: "Estimateur de volumétrie de numérisation",
      en: "Digitisation volume estimator",
    },
    short: {
      fr: "Estimez le nombre de pages et l'espace de stockage d'un projet de numérisation à partir de vos propres hypothèses.",
      en: "Estimate the page count and storage space of a digitisation project from your own assumptions.",
    },
    description: {
      fr: "Saisissez vos quantités et vos hypothèses (pages par unité, résolution, mode couleur, compression) : l'outil détaille le calcul et estime le volume. Gratuit, sans inscription, rien n'est enregistré.",
      en: "Enter your quantities and assumptions (pages per unit, resolution, colour mode, compression): the tool shows the calculation and estimates the volume. Free, no sign-up, nothing is stored.",
    },
    seoTitle: {
      fr: "Estimateur de volumétrie de numérisation : outil gratuit",
      en: "Digitisation volume estimator: free tool",
    },
    seoDescription: {
      fr: "Estimez le nombre de pages et l'espace de stockage d'un projet de numérisation, avec le calcul détaillé et vos propres hypothèses. Gratuit.",
      en: "Estimate the page count and storage space of a digitisation project, with the detailed calculation and your own assumptions. Free.",
    },
    faq: [
      {
        q: {
          fr: "Sur quelles valeurs repose l'estimation ?",
          en: "What values is the estimate based on?",
        },
        a: {
          fr: "Uniquement sur celles que vous saisissez : quantités, pages par unité, résolution (dpi), mode couleur et compression. Aucune valeur moyenne n'est imposée, et le calcul est affiché étape par étape pour que vous puissiez le vérifier.",
          en: "Only on those you enter: quantities, pages per unit, resolution (dpi), colour mode and compression. No average value is imposed, and the calculation is shown step by step so you can check it.",
        },
      },
      {
        q: {
          fr: "L'estimation est-elle fiable ?",
          en: "Is the estimate reliable?",
        },
        a: {
          fr: "C'est un ordre de grandeur, aussi bon que vos hypothèses. Pesez quelques échantillons de vos propres documents numérisés avec vos réglages réels, puis reportez ces mesures dans l'outil.",
          en: "It is an order of magnitude, only as good as your assumptions. Weigh a few samples of your own scanned documents with your real settings, then enter those measurements in the tool.",
        },
      },
      {
        q: {
          fr: "Le calcul est-il gratuit, et faut-il créer un compte ?",
          en: "Is the calculation free, and do I need an account?",
        },
        a: {
          fr: "Il est gratuit et sans inscription. Tout est calculé dans votre navigateur : aucune donnée n'est envoyée ni conservée.",
          en: "It is free and needs no sign-up. Everything is computed in your browser: no data is sent or stored.",
        },
      },
    ],
    appCategory: "BusinessApplication",
    icon: "storage",
    accent: "#A78BFA",
  },
];

const localize = (s: ToolSource, locale: Locale): ToolMeta => ({
  ...s,
  category: s.category[locale],
  title: s.title[locale],
  h1: (s.h1 ?? s.title)[locale],
  short: s.short[locale],
  description: s.description[locale],
  seoTitle: s.seoTitle[locale],
  seoDescription: (s.seoDescription ?? s.description)[locale],
  faq: s.faq.map((f) => ({ q: f.q[locale], a: f.a[locale] })),
});

export const toolsByLocale: Record<Locale, ToolMeta[]> = {
  fr: sources.map((s) => localize(s, "fr")),
  en: sources.map((s) => localize(s, "en")),
};

/** Outils dans la langue voulue */
export const getTools = (locale: Locale) => toolsByLocale[locale];

/** Liste française (assistant, plan du site) */
export const tools: ToolMeta[] = toolsByLocale.fr;

export function getTool(slug: string, locale: Locale = "fr") {
  const t = toolsByLocale[locale].find((x) => x.slug === slug);
  if (!t) throw new Error(`Outil inconnu : ${slug}`);
  return t;
}

export function toolMetadata(slug: string, locale: Locale = "fr"): Metadata {
  const t = getTool(slug, locale);
  return {
    title: t.seoTitle,
    description: t.seoDescription,
    alternates: alternates(locale, `/outils/${t.slug}`),
    openGraph: {
      title: t.seoTitle,
      description: t.seoDescription,
      locale: ogLocale[locale],
      type: "website",
    },
  };
}

/** Adresse absolue d'une page dans la langue voulue (accueil français = racine du site) */
const absolute = (locale: Locale, path: string) => {
  const href = localizeHref(locale, path);
  return href === "/" ? SITE_URL : `${SITE_URL}${href}`;
};

/**
 * Données structurées schema.org d'une page d'outil : WebApplication gratuite, fil d'Ariane et,
 * puisque les questions sont affichées sur la page par ToolShell, FAQPage.
 */
export function toolJsonLd(tool: ToolMeta, locale: Locale) {
  const en = locale === "en";
  const url = absolute(locale, `/outils/${tool.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#application`,
        name: tool.title,
        url,
        description: tool.seoDescription,
        applicationCategory: tool.appCategory,
        operatingSystem: "Web",
        inLanguage: en ? "en" : "fr-CI",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "XOF" },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: en ? "Home" : "Accueil", item: absolute(locale, "/") },
          { "@type": "ListItem", position: 2, name: en ? "Free tools" : "Outils gratuits", item: absolute(locale, "/outils") },
          { "@type": "ListItem", position: 3, name: tool.title, item: url },
        ],
      },
      ...(tool.faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              inLanguage: en ? "en" : "fr-CI",
              mainEntity: tool.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}
