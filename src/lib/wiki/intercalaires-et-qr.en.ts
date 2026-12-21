import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "intercalaires-et-qr",
  title: "QR divider sheets and classification",
  metaTitle: "QR divider sheets, classification plan, document types",
  summary:
    "Generate QR code divider sheets, structure the classification plan and folders, and set up document types and their metadata in DocuPro.",
  intro:
    "Before scanning, you need to know where documents will be filed and how they will be described. This area covers QR code divider sheets, the classification plan with its folders, and document types with their metadata. These reference lists then feed [batch acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot) and [search](/wiki/recherche-et-export/recherche-multicritere). They are set up from the Settings menu of Docu-Archives.",
  features: [
    {
      slug: "generer-des-intercalaires",
      title: "Generate divider sheets",
      h1: "QR divider sheets: generate printable separating pages",
      metaTitle: "QR divider sheets: generate printable dividers",
      summary:
        "Produce a PDF of QR code divider sheets, one A4 page per document type, classification plan item, folder or location, to print before scanning.",
      intro:
        "A divider sheet is a separating page that carries a QR code and the label of the item it represents. You pick a category, tick the items you need, and DocuPro produces a print-ready PDF with one A4 page per item. The sheets are slipped into paper bundles to mark the break between documents. Note: the current [batch acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot) screen does not make use of divider sheets; it works without them, and processing by divider sheets is not offered there.",
      enBref:
        "You choose a category (document type, classification plan, folder, location or blank divider), then the items to print. DocuPro generates a PDF with one QR code A4 sheet per item, opened for printing. The current acquisition screen does not use these sheets yet. The lists come from the reference data described in the [classification plan and folders](/wiki/intercalaires-et-qr/plan-de-classement-et-dossiers) page.",
      sections: [
        {
          title: "Divider sheet categories",
          body: [
            "The screen shows a column of categories, the list of items for the chosen category and a preview of the sheet.",
            [
              "Document type: one sheet per type (invoice, contract, etc.).",
              "Classification plan: one sheet per plan item, shown with its place in the hierarchy.",
              "Folder: one sheet per folder.",
              "Location: one sheet per place in the geolocation reference list.",
              "Blank divider: a single QR code sheet, no selection needed.",
            ],
          ],
        },
        {
          title: "Before you print",
          body: [
            [
              "Generation stays blocked until at least one item is ticked, except for the blank divider.",
              "The \"Filter items…\" field helps find an item in a long list; \"Select all\" then applies to the results shown.",
              "The QR code encodes the category and the item: it is designed to be read back at scanning time.",
            ],
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["agent-numerisation", "archiviste", "administrateur"],
      menu: "Settings › Archives settings › Divider sheets",
      status: "disponible",
      actions: [
        {
          title: "Choose a divider sheet category",
          goal: "Say whether the sheets stand for document types, classification plan items, folders, locations or a blank divider.",
          input: "The category, from the left-hand column.",
          output: "The list of items in that category, shown with their hierarchy.",
        },
        {
          title: "Select the items to print",
          goal: "Tick the items for which a sheet must be produced.",
          input: "The ticked items, optionally narrowed by a keyword filter.",
          output: "A count of selected items and a preview of one sheet.",
          prereq: "Document types, plans, folders or locations must already be created in the setup screens.",
        },
        {
          title: "Generate the divider sheets PDF",
          goal: "Produce the file to print, one QR code A4 sheet per item.",
          output: "A PDF of divider sheets, opened for printing.",
        },
        {
          title: "Generate a blank divider",
          goal: "Get a single QR code sheet that separates two documents without assigning a type or a filing location.",
          output: "A one-page PDF.",
        },
        {
          title: "Insert the sheets into the paper bundle",
          goal: "Place each printed sheet at the right spot before scanning, so the break between documents can be recognised on paper. The current acquisition screen does not make use of divider sheets: the files of a batch are merged into a single document there.",
          prereq: "The sheets must be printed and the bundle ready for the scanner.",
        },
      ],
      faq: [
        {
          q: "What does a divider sheet contain?",
          a: "A QR code, the word \"DIVIDER\" and the label of the item. The blank divider carries a QR code with no associated item.",
        },
        {
          q: "Are divider sheets required to scan?",
          a: "No. The current acquisition screen works without divider sheets and does not make use of the ones you print: the files of a batch are merged into a single document. See the [batch acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot) page.",
        },
        {
          q: "Can I generate divider sheets for storage locations?",
          a: "Yes, the Location category uses the geolocation reference list described in the [classification plan and folders](/wiki/intercalaires-et-qr/plan-de-classement-et-dossiers) page.",
        },
      ],
      related: [
        "intercalaires-et-qr/plan-de-classement-et-dossiers",
        "acquisition-et-ocr/acquisition-par-lot",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
      ],
    },
    {
      slug: "plan-de-classement-et-dossiers",
      title: "Classification plan and folders",
      h1: "Classification plan and folders: organise the archive tree",
      metaTitle: "Classification plan, folders and geolocation",
      summary:
        "Build the tree structure of your archives: classification plan, folders and storage locations, as hierarchical trees you can edit directly on screen.",
      intro:
        "The classification plan, the folders and the geolocation list are three hierarchical reference lists. Each one is shown as a tree: you add an item under a parent, edit its name or code by clicking on it, and deactivate it when needed. Documents are then filed in these trees during [acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot) and found through [search](/wiki/recherche-et-export/recherche-multicritere).",
      enBref:
        "Three administration screens, one per reference list: classification plan, folders and geolocation. Each item has a name, a code and an optional parent. Deactivating an item also removes its sub-items from the available choices, without touching documents already filed.",
      sections: [
        {
          title: "Three reference lists, one way of working",
          body: [
            [
              "Classification plan: the tree of classification codes (for example Human Resources, then Payroll). The code is optional.",
              "Folders: the tree of folders. Name and code are required.",
              "Geolocation: the tree of storage places (building, floor, room, cabinet). Name and code are required. This screen is not listed in the menu; it opens through its direct address.",
            ],
            "In all three screens the tree table is on the left and the \"New item\" form on the right. Clicking a name or a code lets you edit it in place.",
          ],
        },
        {
          title: "Deactivate without losing documents",
          body: [
            "The deactivate button asks for confirmation. It removes the item and its sub-items from the choice lists, but documents already filed remain readable. For a folder, the message says so: the folder will no longer be offered for filing.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Settings › Archives settings › Classification plan",
      status: "disponible",
      actions: [
        {
          title: "Create a classification plan item",
          goal: "Add a classification code to the tree, at the root or under a parent.",
          input: "The item name, an optional parent and an optional code.",
          output: "The new item appears in the tree and in the choice lists.",
        },
        {
          title: "Create a folder",
          goal: "Add a folder to file documents in, at the root or under another folder.",
          input: "The name, the code and an optional parent folder.",
          output: "The folder is offered at acquisition, at indexing and in the search filters.",
        },
        {
          title: "Create a storage location",
          goal: "Describe where the archives are physically kept, from building down to cabinet.",
          input: "The name, the code and an optional parent.",
          output: "A geolocation item, usable in particular to generate location divider sheets.",
        },
        {
          title: "Edit an item name or code",
          goal: "Correct a label or a code without recreating the item.",
          input: "A click on the cell to edit, then the new value.",
          output: "The value is saved and a confirmation message appears.",
        },
        {
          title: "Deactivate an item and its sub-items",
          goal: "Remove a branch from the offered choices when it is no longer useful.",
          prereq: "A confirmation is requested before deactivation.",
          output: "The item and its sub-items are no longer offered; documents already filed remain readable.",
        },
        {
          title: "Export a reference list",
          goal: "Get the list of items in a file, to review or share it.",
          output: "A file exported from the reference list screen.",
        },
      ],
      faq: [
        {
          q: "What is the difference between the classification plan and folders?",
          a: "The classification plan describes the intellectual nature of documents (the classification code), the folder describes their physical grouping. A document can carry both, which is what acquisition and indexing offer.",
        },
        {
          q: "Does deleting a folder delete the documents in it?",
          a: "No. The screen speaks of deactivation: the folder and its sub-folders are no longer offered for filing, but documents already filed remain readable.",
        },
        {
          q: "What is geolocation used for?",
          a: "To describe storage places as a tree. These places can in particular be used for divider sheets, see the [generate divider sheets](/wiki/intercalaires-et-qr/generer-des-intercalaires) page.",
        },
      ],
      related: [
        "intercalaires-et-qr/generer-des-intercalaires",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
    {
      slug: "types-de-document-et-metadonnees",
      title: "Document types and metadata",
      h1: "Document types and metadata: set up indexing",
      metaTitle: "Document types and indexing metadata",
      summary:
        "Define your document types, their default filing, the metadata to capture for each type and the lists of values offered at indexing time in DocuPro.",
      intro:
        "The document type drives everything else: it carries the default filing and the fields to fill in at indexing. You create the types, set their default folder, classification plan and confidentiality level, then link the metadata you need. At [indexing](/wiki/acquisition-et-ocr/indexation-et-validation), the form then builds itself.",
      enBref:
        "Several screens work together: Document types, Type settings, Metadata and Metadata per type, plus List items for the choices of a list field. The type is also a reference point in search and in the document record.",
      sections: [
        {
          title: "The setup screens",
          body: [
            [
              "Document types: the list of types (invoice, contract…). You add them, rename them in place and deactivate them.",
              "Type settings: for a type, the folder, classification plan and confidentiality level offered by default at acquisition.",
              "Metadata: the reusable indexing fields, each with its input type.",
              "Metadata per type: the fields that make up the form of a given type.",
              "List items: the values offered for list-type metadata.",
            ],
          ],
        },
        {
          title: "Metadata input types",
          body: [
            "Each metadata field has an input type that determines the field shown at indexing: text, long text, whole number, date, yes / no or list of values. A list without values offers no choice: its values are entered in the List items screen.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Settings › Archives settings › Document types",
      status: "disponible",
      actions: [
        {
          title: "Create a document type",
          goal: "Add a family of documents that can be chosen at acquisition, at indexing and in the search filters.",
          input: "The label of the type.",
          output: "The type appears in the list and in the choice lists.",
        },
        {
          title: "Set a type's default filing",
          goal: "Prefill the folder, classification plan and confidentiality level when a batch of this type is scanned.",
          input: "The type, then the default folder, plan and confidentiality level.",
          output: "At acquisition, these values are prefilled and can still be changed for the batch.",
          prereq: "The type, and the folders and plans to offer, must exist.",
        },
        {
          title: "Define a metadata field and its input type",
          goal: "Create a reusable indexing field with the right input control.",
          input: "The label of the metadata and its input type.",
          output: "The field is available to be linked to one or more document types.",
        },
        {
          title: "Link metadata to a document type",
          goal: "Choose the fields to fill in for documents of a given type.",
          input: "A document type and the metadata to tick.",
          output: "The indexing form for that type shows exactly those fields.",
          prereq: "The metadata must have been created.",
        },
        {
          title: "Enter the values of a list",
          goal: "Provide the choices offered for a list-of-values metadata field.",
          input: "The metadata concerned and the values to add.",
          output: "The values appear in the drop-down list at indexing.",
        },
        {
          title: "Deactivate a type, a metadata field or a value",
          goal: "Remove a choice from future forms without erasing what has already been entered.",
          prereq: "A confirmation is requested.",
          output: "The choice is no longer offered; values already entered on documents are kept.",
        },
      ],
      faq: [
        {
          q: "Is setting up a type mandatory?",
          a: "No. A type that is not set up still works: the acquisition screen flags it and asks you to choose the folder and the plan by hand.",
        },
        {
          q: "Can I change the default filing when I scan?",
          a: "Yes. The type's values are prefilled, but the folder, plan and confidentiality level can still be changed for the current batch.",
        },
        {
          q: "Where do I find a document's metadata?",
          a: "In the Information tab of the [document record](/wiki/recherche-et-export/fiche-d-un-document) and, to edit it, in the Indexing tab.",
        },
      ],
      related: [
        "acquisition-et-ocr/indexation-et-validation",
        "intercalaires-et-qr/plan-de-classement-et-dossiers",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
  ],
};
