import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "courriers-bureau-d-ordre",
  title: "Mail and correspondence office",
  metaTitle: "Correspondence office: register and track mail",
  summary:
    "Register incoming and outgoing mail, scan it, attach the signed receipt and find every archived item again with Docu-Courriers.",
  intro:
    "Docu-Courriers runs the correspondence office: incoming mail registration with an automatic number, a queue of scanned documents, outgoing mail numbered by type and integration of the signed receipt. Once processed, mail is archived and stays findable through full-text search. Each item has its own record, with its routing, its files and its deadline. Internal circulation (routing, in-tray, follow-up) is described in [routing and in-tray](/wiki/imputation-et-parapheur/imputer-un-courrier).",
  features: [
    {
      slug: "enregistrer-un-courrier-arrive",
      title: "Register incoming mail",
      h1: "Register incoming mail in the correspondence office",
      metaTitle: "Register incoming mail: correspondence office",
      summary:
        "Register incoming mail with an automatic number, its sender, recipient, copies and the scanned PDF. Optional AI-assisted data entry.",
      intro:
        "The \"Enregistrement\" screen is the entry point for incoming mail. The correspondence office clerk fills in the item, attaches the scanned PDF and picks the recipient. The registration number is suggested automatically. An optional AI data-entry feature can pre-fill the form from the document.",
      enBref:
        "A three-section form, a registration number suggested automatically and an attached PDF. The main recipient is then in charge of checking the mail. The AI may suggest fields, but you always validate.",
      sections: [
        {
          title: "The form sections",
          body: [
            [
              "Mail identification: subject, mail date, registration date and registration number.",
              "Sender and recipient: sender's reference, external entity (the correspondent), recipient and people in copy.",
              "Attachment and description: the scanned mail as a PDF and a free-text summary.",
            ],
            "If the document comes from the scanned documents queue, it is already attached to the form: see [scanned documents and scanning agent](/wiki/courriers-bureau-d-ordre/documents-scannes-et-agent-de-numerisation).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre"],
      menu: "Docu-Courriers › Process › Registration",
      status: "disponible",
      actions: [
        {
          title: "Enter the mail identification",
          goal: "Describe the item received: its subject, its date and its registration number.",
          input:
            "The subject, the mail date (required), the registration date and, if needed, another number in place of the suggested one.",
          output:
            "A pre-computed registration number, which the system also generates if the field is left empty.",
        },
        {
          title: "Choose the sender and the recipient",
          goal: "Say where the mail comes from and who must handle it.",
          input:
            "The sender's reference, the sending external entity (can be created on the fly with the \"Create a sender\" button) and the recipient (a recipient role): these three fields are required. The people in copy are optional.",
          output:
            "The mail is addressed to the main recipient, and the people in copy receive a \"copy\" routing.",
          prereq:
            "External entities and recipient roles are set up in the administration area.",
        },
        {
          title: "Attach the scanned mail",
          goal: "Link the scanned PDF and a summary to the item.",
          input: "The PDF file (only PDFs are accepted) and an optional description.",
          output:
            "The PDF is kept with the mail and appears in the \"Files\" tab of its record.",
        },
        {
          title: "Turn on AI-assisted data entry",
          goal: "Save time by letting the AI suggest the subject, date, sender or summary from the document.",
          input:
            "Tick \"Automatic AI entry\", then drop the mail to analyse (PDF or image, limited size).",
          output:
            "Pre-filled fields carry an \"AI\" mark. An unreadable field stays empty rather than invented, and a sender missing from the registered correspondents is flagged.",
          prereq:
            "Optional feature, available depending on your organisation's configuration. Check every field before saving.",
          status: "deploiement",
        },
        {
          title: "Save the mail",
          goal: "Create the item and pass it on to its recipient.",
          output:
            "The mail is created with its starting status \"Drafting\" and its attachment, then appears in the recipient's \"Incoming mail\" queue.",
        },
      ],
      faq: [
        {
          q: "Is the registration number automatic?",
          a: "Yes. It is suggested as soon as the form opens. If you leave the field empty, the system generates one on creation.",
        },
        {
          q: "Does the AI fill in the form for me?",
          a: "No. Automatic entry is optional: it proposes values, marked \"AI\", which you review and correct before saving.",
        },
        {
          q: "Can I register mail without a PDF?",
          a: "No, the scanned mail is required for incoming mail entered directly. A document already dropped in the scanned documents queue is attached automatically.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/documents-scannes-et-agent-de-numerisation",
        "imputation-et-parapheur/controle-des-courriers-arrives",
        "administration-et-utilisateurs/organigramme-et-entites-externes",
      ],
    },
    {
      slug: "documents-scannes-et-agent-de-numerisation",
      title: "Scanned documents and scanning agent",
      h1: "Scanned documents: scan queue and scanning agent",
      metaTitle: "Scanned documents: queue and scanning agent",
      summary:
        "Scans dropped by the scanning agent or by hand land in a queue, ready to be registered as mail in one click.",
      intro:
        "The \"Scanned documents\" screen gathers scanned mail waiting to be registered. Items arrive in two ways: through an agent installed on the scanning workstation, or by manual drop. The \"Register\" button opens the registration form with the scan already attached.",
      enBref:
        "An agent watches the folder where your scanner saves its files and sends them to the queue. You can also drop files by hand. One click on \"Register\" opens the form for [registering incoming mail](/wiki/courriers-bureau-d-ordre/enregistrer-un-courrier-arrive).",
      sections: [
        {
          title: "How scans reach the queue",
          body: [
            [
              "Through the scanning agent: installed on the scanning workstation, it watches the folder where the scanner writes its files and sends each finished file to the queue. Nothing is uploaded by hand any more.",
              "By manual drop: a \"Drop a document\" button accepts several files at once (PDF, JPG, PNG, TIFF).",
            ],
            "After a successful upload, the agent moves the file into a dated subfolder and never sends it again. A rejected file is set aside with a text file giving the reason.",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "agent-numerisation"],
      menu: "Docu-Courriers › Process › Scanned documents",
      status: "disponible",
      actions: [
        {
          title: "Install the agent on the scanning workstation",
          goal: "Have scans reach the queue automatically, without uploading them one by one.",
          input:
            "The DocuPro server address, a service key set once at installation, the workstation name and, if needed, another folder to watch.",
          output:
            "Each scanned file is sent to the \"Scanned documents\" queue. The agent has no user account and no access to other screens.",
          prereq:
            "A Windows workstation connected to the server, and an administrator who has set the service key on the server side.",
          profiles: ["agent-numerisation", "administrateur"],
        },
        {
          title: "Drop a document by hand",
          goal: "Add to the queue a scan that does not go through the agent.",
          input: "One or more PDF, JPG, PNG or TIFF files.",
          output:
            "The files appear in the \"Documents awaiting\" list. If a drop fails, the screen says which files and why.",
        },
        {
          title: "Preview a scan",
          goal: "Check a scan's content before registering it.",
          output:
            "A built-in preview opens without leaving the screen. If the file cannot be found, a clear message says so.",
        },
        {
          title: "Register the scan as mail",
          goal: "Turn a scan into incoming mail without re-uploading the file.",
          output:
            "The registration form opens with a \"Scanned document attached\" banner. Once the mail is registered, the scan leaves the queue.",
        },
        {
          title: "Refresh the queue",
          goal: "See the latest scans received.",
          output:
            "The list (file name, scan date) is updated. If the refresh fails, the screen warns that the list shown may be out of date.",
        },
      ],
      faq: [
        {
          q: "Do I need an agent to use scanned documents?",
          a: "No. The agent avoids manual drops, but you can always drop your files straight from the screen.",
        },
        {
          q: "Which formats are accepted?",
          a: "PDF, JPG, PNG and TIFF.",
        },
        {
          q: "Does the agent delete my files?",
          a: "No. After sending, it moves them into a dated subfolder on the workstation; they are not erased.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "acquisition-et-ocr/acquisition-par-lot",
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
      ],
    },
    {
      slug: "courrier-de-depart-et-decharge",
      title: "Outgoing mail and signed receipt",
      h1: "Numbered outgoing mail and integration of the signed receipt",
      metaTitle: "Outgoing mail and signed receipt (discharge)",
      summary:
        "Create outgoing mail numbered by type, linked to the mail received, then integrate the signed receipt: the item moves to Discharged and is archived.",
      intro:
        "Two screens cover outgoing mail: \"Outgoing mail\" to create the reply, \"Receipt import\" to attach the signed proof of delivery. The number is assigned per outgoing mail type. The receipt closes the item: it moves to \"Discharged\", then is archived.",
      enBref:
        "You create the outgoing mail with a number suggested according to its type. You can link it to an incoming item, which is then archived. Later, the scan of the signed receipt closes the outgoing mail.",
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre"],
      menu: "Docu-Courriers › Dispatch › Outgoing mail",
      status: "disponible",
      actions: [
        {
          title: "Create outgoing mail",
          goal: "Register an outgoing item with its number.",
          input:
            "The subject and date (required), the outgoing mail type, the reference number (suggested according to the type, generated if empty), the external recipient and the PDF to send (optional).",
          output:
            "A numbered outgoing mail, whose drafter is the signed-in user.",
          prereq: "Outgoing mail types are set up in the administration area.",
        },
        {
          title: "Link the outgoing mail to incoming mail",
          goal: "Tie the reply to the incoming item it answers.",
          input:
            "Choose the external recipient, then one of the items already registered for that correspondent.",
          output:
            "After confirmation, the linked item is archived, and therefore closed, when the outgoing mail is created.",
        },
        {
          title: "Integrate the signed receipt",
          goal: "Attach to the outgoing mail the scanned proof of its delivery.",
          input:
            "The outgoing mail concerned (the list only offers those without a receipt) and the scan of the signed receipt, as a PDF.",
          output:
            "The file is flagged \"Signed receipt\" among the mail's files.",
          prereq: "The outgoing mail has been sent and the receipt scanned.",
        },
        {
          title: "Close the mail with the receipt",
          goal: "Complete the outgoing mail's circuit.",
          output:
            "After confirmation, the mail moves to \"Discharged\" and is archived. It leaves the list of outgoing mail awaiting a receipt.",
        },
      ],
      faq: [
        {
          q: "How is outgoing mail numbered?",
          a: "Each outgoing mail type has its own numbering. The number is suggested automatically and generated on creation if left empty.",
        },
        {
          q: "What happens to the incoming item I am replying to?",
          a: "If you link it to the outgoing mail, it is archived when the outgoing mail is created. The screen asks you to confirm first.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
        "courriers-bureau-d-ordre/recherche-de-courriers",
        "administration-et-utilisateurs/parametrage-des-courriers",
      ],
    },
    {
      slug: "recherche-de-courriers",
      title: "Mail search",
      h1: "Search processed and archived mail",
      metaTitle: "Mail search: full text and filters",
      summary:
        "Find processed and archived mail with full-text search and filters: direction, status, correspondent, nature and mail date.",
      intro:
        "The \"Mail search\" screen opens the collection of processed and archived mail. Full-text search covers the subject, the description, the reference and the registration number. Filters narrow the results, and each row opens the [mail record](/wiki/courriers-bureau-d-ordre/fiche-d-un-courrier).",
      enBref:
        "Type a word, a reference or a number, then refine with the filters. Results show the number, subject, direction, correspondent, recipient, status and date. One click opens the record.",
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "destinataire", "direction"],
      menu: "Docu-Courriers › Track › Mail search",
      status: "disponible",
      actions: [
        {
          title: "Run a full-text search",
          goal: "Find an item from a few words.",
          input: "A word or phrase: subject, description, reference or registration number.",
          output: "The list of matching archived mail.",
        },
        {
          title: "Refine with filters",
          goal: "Narrow results down to what you are looking for.",
          input:
            "The direction (Incoming, Outgoing, Internal), the status, the correspondent, the nature and the mail date range.",
          output:
            "Active filters appear above the results, and a \"Clear all\" button removes them.",
        },
        {
          title: "Read the results",
          goal: "Spot the right item quickly.",
          output:
            "The columns: registration number, subject, direction, correspondent, recipient, status and date.",
        },
        {
          title: "Open a mail record",
          goal: "View the details, the routing and the files.",
          output:
            "One click on the row opens the record, with breadcrumbs to go back to the list.",
        },
        {
          title: "Reset the search",
          goal: "Start again from an empty search.",
          output: "The text and all filters are cleared.",
        },
      ],
      faq: [
        {
          q: "Does the search cover mail still in progress?",
          a: "No. This screen covers processed and archived mail. Mail in progress is followed on the follow-up screen.",
        },
        {
          q: "Which fields does full-text search query?",
          a: "The subject, the description, the reference and the registration number.",
        },
      ],
      related: [
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
        "imputation-et-parapheur/suivi-et-validation",
        "recherche-et-export/recherche-multicritere",
      ],
    },
    {
      slug: "fiche-d-un-courrier",
      title: "Mail record",
      h1: "Mail record: information, routing and files",
      metaTitle: "Mail record: tabs and workflow",
      summary:
        "A mail record brings together its information, its routing and its files, with a deadline banner, a preview and the workflow actions.",
      intro:
        "Each item has a full-page record, opened from the work queues or from search. Three tabs group the mail's information, its routing and its files. A banner flags the deadline, and a preview lets you read the document without downloading it.",
      enBref:
        "\"Courrier\" tab for information and actions, \"Imputations\" for who must handle what, \"Fichiers\" for attachments. The mail goes through the statuses Drafting, Drafted, Discharged, then Processed.",
      sections: [
        {
          title: "The life of a mail item",
          body: [
            "A mail item's status moves as follows: Drafting, Drafted, Discharged, then Processed. An item can also be deleted.",
            "Depending on the item's state, the record offers the circuit's actions: mark as processed, record the Director General's approval, discharge, record the reply or archive. See [route a mail item](/wiki/imputation-et-parapheur/imputer-un-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "destinataire", "direction"],
      menu: "Docu-Courriers › Track › Mail search",
      status: "disponible",
      actions: [
        {
          title: "View the mail information",
          goal: "Read the data in the \"Courrier\" tab.",
          output:
            "Registration number, mail date, registration date, correspondent, recipient and description.",
        },
        {
          title: "Read the deadline banner",
          goal: "See at a glance whether the due date is near or past.",
          output:
            "A coloured banner announces the deadline as the due date approaches, then the delay. It disappears once the mail is processed.",
        },
        {
          title: "Preview the mail",
          goal: "Read the document without downloading it.",
          output: "A \"Mail preview\" drawer displays the file.",
        },
        {
          title: "Manage the routing",
          goal: "Know who must handle the mail, and add or close a routing.",
          output:
            "The \"Imputations\" tab lists each routing with its type, its recipient and its state (pending or processed). You can add, process or delete them after confirmation.",
        },
        {
          title: "View and download the files",
          goal: "Reach the mail's attachments.",
          output:
            "The \"Files\" tab lists the attachments, with preview and download. The signed receipt is flagged with a \"Signed receipt\" mark.",
        },
        {
          title: "Move the mail along its circuit",
          goal: "Go from one step to the next without leaving the record.",
          output:
            "Depending on the item's state: \"Mark as processed\", \"DG approval\", \"Discharge\", \"Record the reply\" or \"Archive\". Irreversible actions ask for confirmation.",
        },
      ],
      faq: [
        {
          q: "Where can I see the routing history?",
          a: "In the record's \"Imputations\" tab, which dates each routing. The printable routing slip is described in the \"Route a mail item\" feature.",
        },
        {
          q: "Can an archived item be reopened?",
          a: "No. Archiving closes the item, and the application warns you before doing it.",
        },
      ],
      related: [
        "imputation-et-parapheur/imputer-un-courrier",
        "imputation-et-parapheur/rappels-et-echeances",
        "courriers-bureau-d-ordre/recherche-de-courriers",
      ],
    },
  ],
};
