import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "pret-et-communication",
  title: "Lending and communication of documents",
  metaTitle: "Lending and communicating archived documents",
  summary:
    "Communicate an archived document to a recipient with a loan reason and a due date, then track loans in progress, overdue returns and the full history.",
  intro:
    "When an archived document leaves its folder, you need to know to whom, why and until when. Docu-Archives frames this communication: you choose the folder, the documents, the recipient, the loan reason and the dates. Follow-up screens then show the documents that are out, those that are overdue and the history of returns.",
  features: [
    {
      slug: "communiquer-un-document",
      title: "Communicate a document",
      h1: "Communicate an archived document: lending to a recipient",
      metaTitle: "Communicate an archived document: loan and reason",
      summary:
        "Check out one or more archived documents from a folder to a recipient, with a loan reason, a start date and an expected return date, in a few steps.",
      intro:
        "Communicating a document records its release: who receives it, for what reason, from when and until when. You start from a folder, tick the documents that can be communicated, then fill in the recipient and the dates. The loans you create are then tracked in [communicated documents](/wiki/pret-et-communication/suivi-des-documents-communiques).",
      enBref:
        "You choose a folder, then the documents it contains that can be communicated. You name the recipient, the loan reason, the start date and the expected return. Documents already out, disposed of or frozen are not offered.",
      sections: [
        {
          title: "Which documents can be communicated",
          body: [
            "The screen only offers documents that can really leave. A document already communicated and not returned, a disposed document or a frozen document does not appear in the list. This avoids creating two competing loans on the same item.",
            "If the folder contains no document that can be communicated, the screen tells you so rather than showing an empty list with no explanation.",
          ],
        },
        {
          title: "The loan reason",
          body: [
            "The reason is chosen from a list of loan reasons (for example a consultation). It is managed in the archive settings: you add or edit reasons in place. As long as no reason exists, the communication screen invites you to create one.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["archiviste", "administrateur"],
      menu: "Docu-Archives › Release › Release a document",
      status: "disponible",
      actions: [
        {
          title: "Choose a folder",
          goal: "Name the folder the documents come out of.",
          input: "The folder, chosen from the list of folders.",
          output: "The list of documents in that folder that can be communicated.",
        },
        {
          title: "Select the documents to communicate",
          goal: "Tick one or more documents that leave together for the same recipient.",
          input: "One or more ticked boxes in the list.",
          output:
            "A counter of selected documents, and the list of items with their type and date.",
        },
        {
          title: "Name the recipient and the reason",
          goal: "Say who receives the document and why it is leaving.",
          input: "The recipient (a user) and the loan reason.",
          prereq:
            "At least one loan reason exists in the reference list. If not, create it first.",
        },
        {
          title: "Set the start date and the expected return",
          goal: "Frame the length of the loan.",
          input:
            "The start date, which cannot be in the future, and the expected return date, which must follow the start date.",
          output:
            "The Communicate button stays inactive while the form is incomplete or inconsistent. The required fields show what is missing.",
        },
        {
          title: "Communicate the documents",
          goal: "Record the release and create the communication.",
          output:
            "A message confirms the number of documents communicated, the recipient and the communication number. The documents move to the list of communicated documents.",
          prereq:
            "Your role opens the Communicate a document screen. All required fields are filled in.",
        },
        {
          title: "Manage loan reasons",
          goal: "Keep up to date the reasons for which a document may leave.",
          input: "The label of each reason, created inline or edited in place.",
          output: "A list of reasons offered in the communication screen.",
          profiles: ["administrateur", "archiviste"],
        },
      ],
      faq: [
        {
          q: "Can I communicate several documents at once?",
          a: "Yes. You tick several documents from the same folder: they leave together for the same recipient, with the same reason and the same dates.",
        },
        {
          q: "Why does a document not appear in the list?",
          a: "Because it cannot be communicated: it is already out and not returned, it has been disposed of, or it is frozen.",
        },
        {
          q: "Does the recipient need an account?",
          a: "Yes. The recipient is chosen among the application's users. They find their loans in « My released documents ».",
        },
      ],
      related: [
        "pret-et-communication/suivi-des-documents-communiques",
        "cycle-de-vie-documentaire/dua-expirees-et-epuration",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "suivi-des-documents-communiques",
      title: "Tracking communicated documents",
      h1: "Tracking communicated documents: loans in progress and returns",
      metaTitle: "Tracking communicated documents: loans and returns",
      summary:
        "Track the documents that are out, spot overdue returns, record each return in one click, and review the history of completed communications.",
      intro:
        "Once a document has been communicated, you still need to know where it is and when it comes back. Three screens share this follow-up: all documents that are out, your own loans, and the history of completed communications. A document's return is recorded from the first two. Loans are created with the [communication of a document](/wiki/pret-et-communication/communiquer-un-document).",
      enBref:
        "Communicated documents lists all unreturned loans, with a one-click return. My communicated documents shows only yours. The communications history gathers completed loans, view only.",
      sections: [
        {
          title: "Three screens for three needs",
          body: [
            [
              "Communicated documents: all documents that are out and not returned, for all recipients.",
              "My communicated documents: the recipient's personal view, limited to their own loans.",
              "Communications history: completed loans, view only. There is no longer any return to record.",
            ],
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["archiviste", "utilisateur", "administrateur"],
      menu: "Docu-Archives › Release › Released documents",
      status: "disponible",
      actions: [
        {
          title: "View communicated documents",
          goal: "See every document currently out and to whom it was released.",
          output:
            "A table with the number, the document, the recipient, the reason, the start date, the expected return and the actual return.",
          profiles: ["archiviste", "administrateur"],
        },
        {
          title: "Spot overdue returns",
          goal: "Identify documents whose expected return date has passed.",
          output:
            "Exceeded return dates are flagged in the table, so you can follow up with the recipient.",
        },
        {
          title: "Search for a loan",
          goal: "Find a loan by its document, recipient or reason.",
          input: "A word in the search box, then refresh the list if needed.",
          output: "The list narrowed to matching loans.",
        },
        {
          title: "Record a document's return",
          goal: "Note that the document is back and close the loan.",
          input: "The Return button on the loan's row, then confirmation.",
          output:
            "The loan is closed and leaves the list of communicated documents. It appears in the communications history.",
        },
        {
          title: "View my communicated documents",
          goal: "See the documents released to you and their expected return date.",
          output:
            "The list of your own loans, automatically filtered on your account.",
          profiles: ["utilisateur", "archiviste"],
        },
        {
          title: "View the communications history",
          goal: "Find completed loans and their actual return date.",
          output: "A read-only list, with no return button.",
        },
      ],
      faq: [
        {
          q: "Who can record a document's return?",
          a: "The return is recorded from « Released documents » and « My released documents », depending on the screens your role opens.",
        },
        {
          q: "Where do I find a loan once the document is returned?",
          a: "In the communications history, which gathers completed loans in view-only mode.",
        },
      ],
      related: [
        "pret-et-communication/communiquer-un-document",
        "recherche-et-export/fiche-d-un-document",
        "recherche-et-export/recherche-multicritere",
      ],
    },
  ],
};
