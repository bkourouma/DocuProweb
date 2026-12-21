import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "cycle-de-vie-documentaire",
  title: "Document lifecycle",
  metaTitle: "Document lifecycle: retention periods and disposal",
  summary:
    "Retention rules by document type, retention period (DUA), final disposition, destruction method and disposal of expired records in Docu-Archives.",
  intro:
    "Archived records are not kept indefinitely without a rule. In Docu-Archives, each document type carries a retention rule: compliance period, administrative retention period (DUA), final disposition and destruction method. Documents whose retention period has ended appear in a follow-up list, where the archivist declares them disposed. This step changes the document's status; it does not physically destroy the file.",
  features: [
    {
      slug: "regles-de-conservation",
      title: "Retention rules",
      h1: "Retention rules: DUA, final disposition and destruction method",
      metaTitle: "Retention rules and DUA by document type",
      summary:
        "Set the lifecycle of each document type: compliance period, administrative retention (DUA), final disposition and destruction method, with their lists.",
      intro:
        "The retention rule describes what happens to a document over time. It is defined once per document type, then applies to every document of that type. Each document's deadlines follow from it and feed the follow-up of [expired retention periods](/wiki/cycle-de-vie-documentaire/dua-expirees-et-epuration).",
      enBref:
        "One rule per document type: compliance period, DUA, final disposition and destruction method. Periods are entered in years. Final dispositions and destruction methods come from two reference lists that you maintain.",
      sections: [
        {
          title: "What a rule contains",
          body: [
            "Each rule has four elements, entered for one document type.",
            [
              "Compliance period, in years: how long the document must be kept.",
              "Administrative retention period (DUA), in years: beyond it, the document appears in the list of expired retention periods. A value of 0 means « immediate ».",
              "Final disposition: what happens to the document at the end of its retention, chosen from the list of final dispositions.",
              "Destruction method: how destruction is planned, chosen from the list of destruction methods.",
            ],
          ],
        },
        {
          title: "The related reference lists",
          body: [
            "Final dispositions and destruction methods are simple lists that you complete to suit your practice. You add a row, edit a label by clicking its cell, and deactivate an item after a confirmation. A retention rule can only use items from these lists.",
            "[Document types](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees) must exist before you attach a rule to them.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Settings › Archives settings › Life cycles",
      status: "disponible",
      actions: [
        {
          title: "Define the rule of a document type",
          goal: "Give a document type its compliance period, DUA, final disposition and destruction method.",
          input:
            "The document type, the compliance period and the DUA in years, then, as needed, the final disposition and the destruction method.",
          output:
            "A saved rule for the type. Documents of that type receive deadlines calculated from it.",
          prereq:
            "The document type exists, and the final dispositions and destruction methods you need are created.",
        },
        {
          title: "Edit an existing rule",
          goal: "Correct a period or change a final disposition without starting over.",
          input:
            "The rule to reuse: a button loads it into the form, you adjust the values, then save.",
          output:
            "The rule is replaced. A message warns you when the type already has a rule: saving replaces it.",
        },
        {
          title: "Delete a rule",
          goal: "Remove the rule of one type, or of several types at once.",
          output:
            "Without a rule, documents of the type no longer have a retention deadline and stop appearing in expired retention periods. A confirmation reminds you of this consequence.",
        },
        {
          title: "Manage final dispositions",
          goal: "Keep up to date the list of possible destinations for a document at the end of its retention.",
          input: "The label of each final disposition, created inline or edited in place.",
          output:
            "A list of choices available in the retention rules. An item that is no longer needed is deactivated after confirmation.",
        },
        {
          title: "Manage destruction methods",
          goal: "Keep up to date the list of ways to destroy a document, so they are chosen consistently.",
          input: "The label of each destruction method, created inline or edited in place.",
          output: "A list of choices offered in the retention rules.",
        },
        {
          title: "View a document's lifecycle",
          goal: "See, on a document's record, the rule applied to it and its deadlines.",
          output:
            "The Lifecycle tab shows the type's rule, the compliance period, the DUA, the calculated deadlines, the final disposition and the destruction method. A document-specific exception is flagged when there is one.",
          prereq:
            "The document exists and its type has a retention rule. Without a rule, the tab says so.",
          profiles: ["utilisateur", "archiviste"],
        },
      ],
      faq: [
        {
          q: "What is the DUA?",
          a: "The administrative retention period (DUA, from the French « durée d'utilité administrative ») is how long a record remains useful to day-to-day business. In Docu-Archives, once it is reached, the document appears in the list of expired retention periods so a decision can be made.",
        },
        {
          q: "Can each document type have a different rule?",
          a: "Yes. A rule is defined per document type: an invoice, a contract or a personnel file can have different periods, final disposition and destruction method.",
        },
        {
          q: "What happens if I delete a rule?",
          a: "Documents of that type no longer have a calculable deadline and no longer appear among expired retention periods. The application reminds you before you confirm.",
        },
      ],
      related: [
        "cycle-de-vie-documentaire/dua-expirees-et-epuration",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "dua-expirees-et-epuration",
      title: "Expired DUA and disposal",
      h1: "Expired retention periods: declaring documents disposed",
      metaTitle: "Expired DUA and disposal of archived documents",
      summary:
        "Spot documents whose retention period has ended, understand their deadlines, then declare them disposed. Disposal is not physical destruction.",
      intro:
        "The expired DUA screen lists documents whose administrative retention period has ended or is about to end. For each one, you see the final disposition and destruction method set by the [retention rule](/wiki/cycle-de-vie-documentaire/regles-de-conservation). The archivist can then declare documents disposed, one by one or by multiple selection.",
      enBref:
        "Expired documents appear in a filterable list with their deadlines. Declaring them disposed moves them to the « Disposed » status and into the list of disposed documents. This operation changes the document's status; it does not physically destroy the file.",
      sections: [
        {
          title: "Disposal and physical destruction are two different things",
          body: [
            "Declaring a document disposed changes its records status. The document leaves the expired DUA list and joins the list of disposed documents, which you can view but not edit.",
            "Disposal is not physical destruction of the file. The screen says so in an explanatory note. Actual destruction, by the method set in the rule, remains an operation your organization carries out under its own procedures.",
          ],
        },
        {
          title: "Reading the list columns",
          body: [
            [
              "Count start: the document's date or, failing that, its creation date. This is the starting point for calculating deadlines.",
              "DUA deadline: the date on which the administrative retention period ends.",
              "Compliance deadline: the end date of the compliance period.",
              "Final disposition and destruction method: those of the document type's rule.",
            ],
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["archiviste", "administrateur"],
      menu: "Docu-Archives › Control › Expired retention periods",
      status: "disponible",
      actions: [
        {
          title: "Display documents with an expired DUA",
          goal: "See the documents whose DUA has ended, and those about to expire.",
          input:
            "A deadline window: expired today, or expiring within 3, 6 or 12 months.",
          output:
            "The list of documents concerned, with the time remaining or elapsed for each and the cut-off date used.",
          prereq:
            "The document types concerned have a retention rule.",
        },
        {
          title: "Search for an expired document",
          goal: "Quickly find a document in the list.",
          input: "A word from the title, a piece number or a document type.",
          output: "The list narrowed to matching documents.",
        },
        {
          title: "Check deadlines before deciding",
          goal: "Verify the dates, final disposition and destruction method of each document before any disposal.",
          output:
            "A clear reading of the count start, DUA deadline, compliance deadline, final disposition and destruction method.",
        },
        {
          title: "Declare documents disposed",
          goal: "Move expired documents to the « Disposed » status.",
          input: "A selection of documents in the list, then confirmation.",
          output:
            "The documents leave the expired DUA list and join the disposed documents list. No file is physically destroyed.",
          prereq:
            "Your role opens the expired DUA screen. Check the deadlines before you confirm.",
        },
        {
          title: "View disposed documents",
          goal: "Find documents that have already been disposed and their retention information.",
          output:
            "A read-only list: document, type, folder, date, DUA deadline, final disposition and destruction method.",
        },
      ],
      faq: [
        {
          q: "Does disposal delete the file?",
          a: "No. Disposal changes the document's records status. It is not physical destruction, and the application does not destroy the file at this step.",
        },
        {
          q: "Why does a document not appear in the expired DUA list?",
          a: "Either its DUA has not been reached for the chosen window, or its document type has no retention rule, or it has already been disposed.",
        },
      ],
      related: [
        "cycle-de-vie-documentaire/regles-de-conservation",
        "recherche-et-export/fiche-d-un-document",
        "pret-et-communication/communiquer-un-document",
      ],
    },
  ],
};
