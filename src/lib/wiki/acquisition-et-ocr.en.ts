import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "acquisition-et-ocr",
  title: "Batch acquisition of scanned documents",
  metaTitle: "Batch scanning: indexing and validation",
  summary:
    "Load your scanned documents into DocuPro in batches, follow the processing, then index and validate each document with a built-in viewer.",
  intro:
    "Batch acquisition is the entry point for scanned documents in Docu-Archives. You choose the document type and the filing location, drop your PDFs, the processing runs on screen, then you index and validate the batch. The current processing applies no OCR: the text of the pages is not read at acquisition, and [search](/wiki/recherche-et-export/recherche-multicritere) relies on the indexing fields you fill in. The reference data used comes from the [document types](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
  features: [
    {
      slug: "acquisition-par-lot",
      title: "Batch acquisition",
      h1: "Batch scanning: upload PDFs and start processing",
      metaTitle: "Batch scanning: upload PDFs into the records system",
      summary:
        "Choose the document type and filing location, drop your scanned PDFs and follow the batch processing through to indexing, step by step in DocuPro.",
      intro:
        "The Batch acquisition screen guides you in four steps: Destination, Files, Processing, Indexing. You say what you are scanning, drop PDF files, DocuPro processes the batch and you move on to [indexing and validation](/wiki/acquisition-et-ocr/indexation-et-validation). A batch that fails can be restarted without starting over.",
      enBref:
        "You choose a document type, a destination folder and a classification plan, then drop PDFs. In the current screen, the files of a batch are merged into a single document, with no OCR and no splitting, to be indexed by hand. The [QR divider sheets](/wiki/intercalaires-et-qr/generer-des-intercalaires) mode with OCR reading exists in the processing but is not offered by the screen: the current screen does not make use of divider sheets.",
      sections: [
        {
          title: "The four steps of the screen",
          body: [
            [
              "Destination: the document type of the batch, the destination folder, the classification plan and, if needed, the confidentiality level.",
              "Files: dropping PDFs by drag and drop or by selection, then \"Start processing\".",
              "Processing: a progress bar follows the batch; on failure, \"Restart processing\" is offered.",
              "Indexing: once the batch is ready, the indexing window opens automatically.",
            ],
          ],
        },
        {
          title: "Default values from the type",
          body: [
            "When the document type is set up, the folder, classification plan and confidentiality level are prefilled. You can change them for the batch. If the type is not set up, the screen says so and points to the [type settings](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["agent-numerisation", "archiviste"],
      menu: "Docu-Archives › Deposit › Batch acquisition",
      status: "disponible",
      actions: [
        {
          title: "Choose the document type and destination",
          goal: "Say what the batch contains and where to file it before dropping any file.",
          input: "The document type, the destination folder, the classification plan and, optionally, the confidentiality level.",
          output: "Values prefilled by the type settings, which can be changed for this batch.",
          prereq: "The types, folders and plans must exist.",
        },
        {
          title: "Drop the PDF files",
          goal: "Add the scanned documents to the batch.",
          input: "One or more PDF files, by drag and drop or selection. Other formats are refused.",
          output: "The list of files ready to be sent.",
        },
        {
          title: "Start batch processing",
          goal: "Send the files and start the processing.",
          output: "A numbered batch whose progress is shown on screen.",
          prereq: "At least one PDF file, a type, a folder and a plan must be chosen.",
        },
        {
          title: "Follow the batch and restart after a failure",
          goal: "Check that the processing completes and resume a failed batch.",
          output: "A table of the documents produced (document, item number, type, pages, status), or an error message with \"Restart processing\".",
        },
        {
          title: "Start a new batch",
          goal: "Start from scratch once the batch is finished or abandoned.",
          output: "The screen goes back to the Destination step.",
        },
      ],
      faq: [
        {
          q: "Which file formats are accepted?",
          a: "PDF files only. Any other format is refused with the message \"Only PDF files are accepted\".",
        },
        {
          q: "What happens to a batch whose processing fails?",
          a: "The screen shows the failure and offers \"Restart processing\". If tracking is interrupted, \"Check status\" lets you read the progress again.",
        },
        {
          q: "What are QR divider sheets used for in acquisition?",
          a: "They mark the breaks between documents in a bundle. The current screen does not make use of divider sheets and applies no OCR; the [generate divider sheets](/wiki/intercalaires-et-qr/generer-des-intercalaires) page describes how they are produced.",
        },
      ],
      related: [
        "acquisition-et-ocr/indexation-et-validation",
        "intercalaires-et-qr/generer-des-intercalaires",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
      ],
    },
    {
      slug: "indexation-et-validation",
      title: "Indexing and validation",
      h1: "Indexing and validation: describe and archive the documents of a batch",
      metaTitle: "Document indexing and batch validation",
      summary:
        "Fill in the metadata of each document in the batch in a window with a PDF viewer, then validate the document or the whole batch to archive it.",
      intro:
        "When processing is complete, the indexing window opens full screen: the document is shown on the left, the form on the right. The batch filing (type, plan, folder, confidentiality) is recalled, and the metadata fields depend on the document type. You save, then you validate: a validated document is archived and becomes [searchable](/wiki/recherche-et-export/recherche-multicritere).",
      enBref:
        "You fill in the fields of the document type, you can apply the same values to all documents in the batch, then you save. Validating the document or the whole batch asks for confirmation and archives the documents. The fields shown come from the [metadata setup](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
      sections: [
        {
          title: "In the indexing window",
          body: [
            [
              "On the left, the viewer shows the document. If the preview is unavailable, indexing is still possible.",
              "On the right, the batch filing is recalled, followed by the fields of the document type.",
              "For a batch of several documents, the \"Batch documents\" list lets you move from one to another, and the \"Apply to all\" button copies the fields that are filled in; an empty field is left unchanged.",
              "A counter shows how many documents are already validated.",
            ],
          ],
        },
        {
          title: "Keyboard shortcuts",
          body: [
            "The down and right arrows go to the next document, the up and left arrows to the previous one, and the Enter key saves. These shortcuts have no effect while you are typing in a field.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["agent-numerisation", "archiviste"],
      menu: "Docu-Archives › Deposit › Batch acquisition",
      status: "disponible",
      actions: [
        {
          title: "Fill in a document's metadata",
          goal: "Describe the document with the fields provided for its type.",
          input: "The field values: text, date, number, yes / no or a choice from a list, depending on the setup.",
          output: "A form adapted to the document type, which can be saved at any time.",
          prereq: "The metadata must be linked to the document type in the setup.",
        },
        {
          title: "Apply common fields to all documents",
          goal: "Save time when several documents in a batch share the same values.",
          input: "The common fields filled in. An empty field is left unchanged.",
          output: "The values are copied to every document in the batch.",
        },
        {
          title: "Move between the documents of the batch",
          goal: "Go from one document to another without leaving the window.",
          input: "A click in the \"Batch documents\" list, the Previous and Next buttons or the arrow keys.",
          output: "The viewer and the form show the chosen document.",
        },
        {
          title: "Save the indexing",
          goal: "Keep what you entered without archiving the document yet.",
          output: "The message \"Indexing saved\". Closing the window with unsaved changes asks for confirmation.",
        },
        {
          title: "Validate a document or the whole batch",
          goal: "Archive the document, or all the documents of the batch, once the indexing is correct.",
          input: "A confirmation before validation.",
          output: "Validated documents are archived. When all of them are, the screen announces that acquisition is complete and ready for a new batch.",
        },
        {
          title: "Reopen the indexing of an archived document",
          goal: "Correct a description afterwards from the document record.",
          output: "The Indexing tab of the document record, offered according to your rights.",
          prereq: "A sufficient permission level on the document.",
        },
      ],
      faq: [
        {
          q: "Are the fields to fill in the same for every document?",
          a: "No, they depend on the document type chosen for the batch. They are defined in the [type and metadata setup](/wiki/intercalaires-et-qr/types-de-document-et-metadonnees).",
        },
        {
          q: "What happens if I close the window while typing?",
          a: "If changes are not saved, you are asked to confirm. You can save before closing, and resume indexing later from the batch.",
        },
        {
          q: "Where is the filing chosen for the batch kept?",
          a: "It is set at the Destination step of [batch acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot) and simply recalled in the indexing window.",
        },
      ],
      related: [
        "acquisition-et-ocr/acquisition-par-lot",
        "intercalaires-et-qr/types-de-document-et-metadonnees",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
  ],
};
