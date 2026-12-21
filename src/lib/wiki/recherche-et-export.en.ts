import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "recherche-et-export",
  title: "Search, record and export",
  metaTitle: "Document search, document record and export",
  summary:
    "Find documents by keyword and filters, open their detailed record, export results to Excel, CSV, PDF or Word and navigate quickly with Ctrl+K.",
  intro:
    "Once documents are archived, you need to find them fast. Search combines free text (label, reference) with filters; results can be exported and each document has its detailed record. A command palette, opened with Ctrl+K, also lets you jump straight to a screen. Only the documents you are allowed to view appear in the results.",
  features: [
    {
      slug: "recherche-multicritere",
      title: "Multi-criteria search",
      h1: "Document search: free text and combined filters",
      metaTitle: "Document search: free text and filters",
      summary:
        "Search the label and reference of documents, then refine by type, folder, classification plan, file type and dates. Sort and page through the results.",
      intro:
        "The Search screen in Docu-Archives combines a large search bar with advanced filters. You type words, add criteria, and the results table updates. Applied criteria appear as chips that you remove one by one. Each result opens the [document record](/wiki/recherche-et-export/fiche-d-un-document), and the table can be [exported](/wiki/recherche-et-export/export-des-resultats).",
      enBref:
        "The search bar covers the label and the reference of documents; its on-screen hint also mentions OCR text, but the current acquisition processing applies no OCR. Advanced filters add document type, folder, classification plan, file type and a date range. Your access rights apply: a document you are not allowed to view does not appear.",
      sections: [
        {
          title: "Available criteria",
          body: [
            [
              "Free text: search in the label and the reference.",
              "Document type, folder, classification plan: choices from the organisation's reference lists.",
              "File type: filter on the document format.",
              "Document date: a \"From … To …\" range.",
            ],
            "The search only runs when you click \"Search\" or press Enter, not on every keystroke.",
          ],
        },
        {
          title: "Reading the results",
          body: [
            "The table title shows the number of results. The Label, Document type, Registered on, Folder and Classification plan columns sort with one click, and pagination offers several page sizes. Criteria, sort order and page are kept in the page address: when you come back from a record, your search is still there.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Browse › Search",
      status: "disponible",
      actions: [
        {
          title: "Search by keyword",
          goal: "Find a document from words in its label or its reference.",
          input: "One or more words in the search bar.",
          output: "The list of matching documents that you are allowed to view.",
        },
        {
          title: "Refine with advanced filters",
          goal: "Narrow the results by type, folder, classification plan, file type or period.",
          input: "One or more filters, alone or combined with free text.",
          output: "A reduced table and chips recalling the active filters.",
        },
        {
          title: "Remove a filter or clear everything",
          goal: "Widen the search without starting over.",
          input: "A click on a chip's cross, on \"Clear all\" or on \"Reset\".",
          output: "The table is recalculated with the remaining criteria.",
        },
        {
          title: "Sort and page the results",
          goal: "Order the results and move through a long list.",
          input: "A click on a column header, then the choice of page or page size.",
          output: "A sorted, paged table whose state is kept in the page address.",
        },
        {
          title: "Open a document from the results",
          goal: "View the details of a document you found.",
          input: "A click on the document label.",
          output: "The document record, with its preview and information.",
        },
      ],
      faq: [
        {
          q: "Does the search cover the content of documents?",
          a: "It covers the label and the reference. Text read by OCR is only taken into account when it exists, and the current acquisition processing applies no OCR. To ask a question in plain language, see [AI search](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions).",
        },
        {
          q: "Why doesn't a document I am looking for appear?",
          a: "Only documents you are allowed to view are listed. A missing permission or a confidentiality level higher than your clearance hides the document.",
        },
        {
          q: "How do I get my search back after opening a record?",
          a: "The record's back button returns to the list with the same criteria, sort order and page.",
        },
      ],
      related: [
        "recherche-et-export/export-des-resultats",
        "recherche-et-export/fiche-d-un-document",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
    {
      slug: "export-des-resultats",
      title: "Exporting results",
      h1: "Export search results to Excel, CSV, PDF or Word",
      metaTitle: "Export results to Excel, CSV, PDF and Word",
      summary:
        "Export the list of documents found to Excel, CSV, PDF or Word: the file mirrors exactly the criteria and sort order shown in the search screen.",
      intro:
        "From the [search](/wiki/recherche-et-export/recherche-multicritere) screen, the Export menu produces a file from the results. You pick one of four formats: Excel, CSV, PDF or Word. The file reflects the current filters and sort order, so you can share or archive a precise list.",
      enBref:
        "The Export menu offers Excel, CSV, PDF and Word. The export reuses the criteria and sort order of your search. It is disabled while there are no results.",
      sections: [
        {
          title: "Which format to choose",
          body: [
            [
              "Excel and CSV: to rework the list in a spreadsheet.",
              "PDF: for a list ready to print or to send.",
              "Word: to insert the list into a working document.",
            ],
          ],
        },
        {
          title: "Good to know",
          body: [
            "The export depends on your rights: it only contains documents that the search shows you. The setup screens (classification plan, folders, document types) also offer their own export.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Browse › Search",
      status: "disponible",
      actions: [
        {
          title: "Export results to Excel",
          goal: "Get the list in a workbook you can rework.",
          input: "The \"Excel\" choice in the Export menu.",
          output: "A downloaded file containing the results shown.",
          prereq: "A search that returns at least one result.",
        },
        {
          title: "Export results to CSV",
          goal: "Get a plain-text list that is easy to import into another tool.",
          input: "The \"CSV\" choice in the Export menu.",
          output: "A downloaded CSV file.",
          prereq: "A search that returns at least one result.",
        },
        {
          title: "Export results to PDF",
          goal: "Get a list ready to print or send.",
          input: "The \"PDF\" choice in the Export menu.",
          output: "A downloaded PDF file.",
          prereq: "A search that returns at least one result.",
        },
        {
          title: "Export results to Word",
          goal: "Get the list in a document you can complete.",
          input: "The \"Word\" choice in the Export menu.",
          output: "A downloaded Word document.",
          prereq: "A search that returns at least one result.",
        },
        {
          title: "Export a precise selection",
          goal: "Get only the documents of a folder, a type or a period.",
          input: "Filters applied before the export, together with the sort order you want.",
          output: "A file limited to the filtered documents, in the chosen order.",
        },
      ],
      faq: [
        {
          q: "What does the exported file contain?",
          a: "The documents that the search displays, according to the current criteria and sort order. The export therefore follows what you see on screen.",
        },
        {
          q: "Why is the Export button greyed out?",
          a: "Because the search returns no results. Widen the criteria, see the [multi-criteria search](/wiki/recherche-et-export/recherche-multicritere) page.",
        },
        {
          q: "Can I export the documents themselves?",
          a: "The export produces a list of documents. To get a file, open the [document record](/wiki/recherche-et-export/fiche-d-un-document) and use the viewer.",
        },
      ],
      related: [
        "recherche-et-export/recherche-multicritere",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "fiche-d-un-document",
      title: "Document record",
      h1: "Document record: information, rights, lifecycle and history",
      metaTitle: "Document record: tabs, rights and history",
      summary:
        "Open a document record to view its information, preview, lifecycle, access rights, integrity, versions and history, according to your permission level.",
      intro:
        "A click on a [search](/wiki/recherche-et-export/recherche-multicritere) result opens the document record. At the top, a button opens the preview and badges recall your rights on the document and whether it is frozen. Below, tabs group the information, indexing, lifecycle, access, security, versions and history.",
      enBref:
        "The record first shows the Information tab, with the label, type, folder, classification plan, confidentiality level and metadata. The other tabs depend on your rights: some only appear from the editing permission level. Retention rules belong to the [document lifecycle](/wiki/cycle-de-vie-documentaire/regles-de-conservation).",
      sections: [
        {
          title: "The tabs of the record",
          body: [
            [
              "Information: label, type, registration date, folder, classification plan, confidentiality level and metadata filled in.",
              "Indexing: editing the description information (according to your rights).",
              "Lifecycle: the type's retention rule, periods, due dates, final disposition and destruction method.",
              "Access by user and Access by profile: rights granted by name on the document, see [rights per document](/wiki/gouvernance-et-securite/droits-par-document).",
              "Security and compliance: fingerprint, integrity check and server seal, see [integrity and sealing](/wiki/gouvernance-et-securite/integrite-et-scellement).",
              "Versions: list of versions and upload of a new PDF version, see [versions and restore](/wiki/espaces-et-editeur/versions-et-restauration).",
              "History: log of views and changes.",
            ],
          ],
        },
        {
          title: "Document preview",
          body: [
            "The \"View document\" button opens a panel with the viewer: thumbnails, zoom, rotation, in-text search, printing, download and full screen. For a document written in the editor, the button becomes \"Open document\" and opens the editor.",
          ],
        },
      ],
      modules: ["docu-archives", "socle"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Browse › Search",
      status: "disponible",
      actions: [
        {
          title: "View the information and metadata",
          goal: "Know a document's filing and description at a glance.",
          output: "The label, type, registration date, folder, plan, confidentiality level and number of metadata fields filled in.",
        },
        {
          title: "View the document",
          goal: "Read the document without leaving the record.",
          output: "A preview with zoom, rotation, in-text search, printing, download and full screen.",
        },
        {
          title: "Edit the document's indexing",
          goal: "Correct the label, the filing or the metadata.",
          input: "The new values in the Indexing tab.",
          output: "The message \"Indexing saved\" and a return to the Information tab.",
          prereq: "An editing permission level on the document.",
        },
        {
          title: "View the document's lifecycle",
          goal: "See the applicable retention rule, the due dates and the planned final disposition.",
          output: "The type's rule, the administrative-use and compliance periods, the calculated due dates and the destruction method.",
          prereq: "A retention rule must be linked to the document's type.",
        },
        {
          title: "Manage access to the document",
          goal: "Grant or withdraw a named right on the document, for a user or a profile.",
          input: "A user or a profile, a permission level and, if needed, a period.",
          output: "The right appears in the list and can be withdrawn.",
          prereq: "The right to manage the document's access.",
        },
        {
          title: "Check integrity and upload a version",
          goal: "Make sure the file has not been altered, and add a new PDF version if needed.",
          output: "A check result, the server seal and the list of versions.",
          prereq: "An editing permission level, and an archivist level to apply a seal.",
        },
        {
          title: "View the history",
          goal: "Know who viewed or changed the document, and when.",
          output: "A dated log of events on the document.",
        },
      ],
      faq: [
        {
          q: "Why are some tabs missing?",
          a: "The Indexing tab only appears with an editing permission level, and the actions in the Versions and Security tabs also depend on your level on the document.",
        },
        {
          q: "What does the \"Frozen\" badge mean?",
          a: "It flags a frozen document: among other things, it is not offered for [loan](/wiki/pret-et-communication/communiquer-un-document).",
        },
        {
          q: "What happens if the file cannot be found?",
          a: "The record shows \"No preview\" and stays usable: information, access rights and history remain available.",
        },
      ],
      related: [
        "recherche-et-export/recherche-multicritere",
        "gouvernance-et-securite/droits-par-document",
        "gouvernance-et-securite/integrite-et-scellement",
      ],
    },
    {
      slug: "recherche-globale-et-raccourcis",
      title: "Global search and shortcuts",
      h1: "Global search and keyboard shortcuts: the Ctrl+K palette",
      metaTitle: "Global search and Ctrl+K keyboard shortcut",
      summary:
        "Open the command palette with Ctrl+K (⌘K on Mac) to jump to a screen or start an action in a few keystrokes, according to your rights in DocuPro.",
      intro:
        "DocuPro's top bar contains a \"Go to a screen\" trigger. A click on it, or the Ctrl+K shortcut (⌘K on Mac), opens a command palette: you type a few letters, the list filters, Enter opens the screen. It is the fastest way to navigate, for example to [document search](/wiki/recherche-et-export/recherche-multicritere) or [batch acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot).",
      enBref:
        "The palette searches the application's screens and actions, not the content of documents. It also recognises words close to the labels and only shows what your role lets you open. On a phone, a magnifier icon replaces the fake field.",
      sections: [
        {
          title: "What the palette contains",
          body: [
            [
              "Actions: start a new batch, generate divider sheets, search documents.",
              "The menu screens your role gives access to, grouped by section.",
              "Account commands: My profile and Sign out.",
            ],
          ],
        },
        {
          title: "From the keyboard",
          body: [
            "Ctrl+K or ⌘K opens the palette. The up and down arrows move through the results, Enter opens the selected one and Esc closes the window. The number of results is announced to screen readers.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["utilisateur"],
      menu: "Top bar › Go to a screen",
      status: "disponible",
      actions: [
        {
          title: "Open the command palette",
          goal: "Reach quick navigation from any screen.",
          input: "The Ctrl+K shortcut (⌘K on Mac), or a click on \"Go to a screen\" in the top bar.",
          output: "A window with a \"Search for a page or an action…\" field.",
        },
        {
          title: "Go to a screen by name",
          goal: "Open a screen without browsing the menu.",
          input: "A few letters of the label or a close word (for example \"loan\", \"scan\", \"QR\").",
          output: "The list of matching screens that your role lets you open.",
        },
        {
          title: "Start a common action",
          goal: "Directly start a new batch, generate divider sheets or search documents.",
          input: "The name of the action in the palette.",
          output: "The matching screen opens.",
        },
        {
          title: "Navigate and confirm from the keyboard",
          goal: "Use the palette without a mouse.",
          input: "Up and down arrows, Enter to open, Esc to close.",
          output: "The chosen screen opens, or the palette closes.",
        },
        {
          title: "Sign out or open your profile",
          goal: "Reach account commands without going through the user menu.",
          input: "\"My profile\" or \"Sign out\" in the palette.",
          output: "The profile opens, or the session ends.",
        },
      ],
      faq: [
        {
          q: "Does the palette search my documents?",
          a: "No, it searches screens and actions. To look for a document, use the [multi-criteria search](/wiki/recherche-et-export/recherche-multicritere).",
        },
        {
          q: "Why doesn't a screen appear in the palette?",
          a: "Because your role does not give access to that screen: the palette applies the same rights as the menu.",
        },
        {
          q: "How do I open it on a phone?",
          a: "With the magnifier icon in the top bar, which replaces the \"Go to a screen\" field on small screens.",
        },
      ],
      related: [
        "recherche-et-export/recherche-multicritere",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
  ],
};
