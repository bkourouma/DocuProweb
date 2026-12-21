import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "connecteurs-workflows-et-ia",
  title: "Connectors, workflows and AI",
  metaTitle: "Connectors, Docu-Flow workflows and AI search",
  summary:
    "Pull documents from external sources, route work with Docu-Flow and query your documents with an optional AI, always validated by a person.",
  intro:
    "This area groups the most recent Docu-GED features: connectors that pull documents from external sources, Docu-Flow workflows that route work between people and agents, and AI search. These features are being rolled out: their availability for an organisation is confirmed in a demonstration. AI is always optional: it proposes, a person validates. It is set up from the AI settings screen, which is reserved for administrators.",
  features: [
    {
      slug: "connecteurs",
      title: "Connectors",
      h1: "Source connectors: import documents from a folder, a mailbox or the cloud",
      metaTitle: "Connectors: import documents from your sources",
      summary:
        "Link DocuPro to a watched folder, a mailbox, Google Drive, OneDrive, SharePoint or Outlook to import your documents as copies, in place or in sync.",
      intro:
        "A connector links DocuPro to an external source from which documents are imported. An administrator creates it, chooses the source type and the import mode, then starts or schedules synchronisation. Imported documents are added to your records system with their provenance, and can feed [AI search](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions).",
      enBref:
        "Supported source types: watched folder, dedicated mailbox, Google Drive, Microsoft OneDrive, SharePoint, Outlook attachments and WhatsApp Business messaging. Three import modes: copy, in-place indexing and synchronisation. The connectors screen is reserved for administration.",
      sections: [
        {
          title: "The three import modes",
          body: [
            [
              "Copy: the file is imported into DocuPro, which becomes its custodian; the source is no longer needed afterwards.",
              "In-place indexing: only the text is kept for search; the file stays in the source.",
              "Synchronisation: the copy is kept up to date, and changes made in the source are carried over.",
            ],
            "Not every type offers every mode: the mode is sometimes imposed by the source type, and the screen says so.",
          ],
        },
        {
          title: "Original permissions and groups",
          body: [
            "An imported document is never more open than in its source. You map source addresses or accounts to DocuPro groups; without a mapping, the document is only visible to the fallback groups you specify. Permission changes made later in the source are not automatically carried over to documents already imported.",
          ],
        },
        {
          title: "Tracking what was imported",
          body: [
            "A connector's detail page lists the synchronisations (start, end, result, items created, in error or duplicated) and the imported items with their provenance: status, original dates, author, original permissions and a link to the document. Content that is already present is recognised as a duplicate.",
          ],
        },
      ],
      modules: ["docu-ged", "socle"],
      profiles: ["administrateur"],
      menu: "Settings › Administration › Connectors",
      status: "deploiement",
      actions: [
        {
          title: "Create a connector",
          goal: "Declare a source from which to import documents.",
          input: "A label, the source type, the import mode, the destination folder and the schedule.",
          output: "An active connector, listed in the Connectors screen. The type cannot be changed afterwards.",
          prereq: "The administrator role.",
        },
        {
          title: "Authorise access to a cloud source account",
          goal: "Link a Google or Microsoft account to the connector, read-only.",
          input: "An authorisation given from the connector's \"Authorise\" button.",
          output: "The connector can read the account's files or attachments, without changing or deleting them.",
          prereq: "The Google Drive, OneDrive, SharePoint or Outlook connector must be saved.",
        },
        {
          title: "Map source permissions to DocuPro groups",
          goal: "Decide who can see the imported documents.",
          input: "\"Source address or account → DocuPro group\" mappings and fallback groups.",
          output: "Imported documents are visible to the designated groups, never more than in the source.",
        },
        {
          title: "Test the connection",
          goal: "Check that DocuPro reaches the source with the settings entered.",
          output: "A \"Connection test succeeded\" or \"Connection test failed\" message.",
        },
        {
          title: "Start or schedule a synchronisation",
          goal: "Import the source's new items, on demand or at a regular interval.",
          input: "The \"Synchronise now\" button, or an interval in minutes.",
          output: "A synchronisation run, listed with its result.",
        },
        {
          title: "View synchronisations and imported items",
          goal: "Know what was imported, what is in error and what is a duplicate.",
          output: "The history of runs and the list of items with their status, provenance and document.",
        },
        {
          title: "Enable or disable a connector",
          goal: "Pause or resume a connector without recreating it.",
          prereq: "A confirmation is requested before disabling.",
          output: "The connector is no longer synchronised while it is inactive.",
        },
      ],
      faq: [
        {
          q: "Does DocuPro modify the files in the source?",
          a: "No. Folder and mailbox connectors read the source without changing it, and the authorisation requested from cloud accounts is read-only.",
        },
        {
          q: "Are the source's access permissions copied automatically?",
          a: "Not in full. You map source accounts to DocuPro groups, with fallback groups. A permission change or removal made later in the source is not automatically carried over to the document already imported.",
        },
        {
          q: "Are imported documents analysed by AI?",
          a: "Only if AI is enabled by your administrator, see [AI settings](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia). Otherwise, no content is sent to a model.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
    {
      slug: "workflows-docu-flow",
      title: "Docu-Flow workflows",
      h1: "Docu-Flow workflows: design, launch and track processing flows",
      metaTitle: "Docu-Flow workflows: flows, tasks and AI agents",
      summary:
        "Design step-by-step flows, launch them, handle your tasks in a single inbox and track each instance in the log, with AI agents validated by a person.",
      intro:
        "Docu-Flow routes a piece of work (a letter, a document, a request) between people and, optionally, AI agents, following a flow of steps drawn on screen. Each human step is assigned to a person, a group or a role; every decision is logged. An agent proposes, a person validates. Workflows build on the organisation's [correspondence](/wiki/imputation-et-parapheur/imputer-un-courrier) and documents.",
      enBref:
        "Five screens cover the cycle: Workflow design, Launch a workflow, Task inbox, Workflow tracking and Workflow administration. An administrator authorises agent tools, sets cost caps and has an emergency stop. AI remains optional and subject to human validation.",
      sections: [
        {
          title: "The Docu-Flow screens",
          body: [
            [
              "Workflow design: create a flow from a template or by describing the need in plain language, adjust it in a graphical editor, check and publish. A published version no longer changes.",
              "Launch a workflow: pick a published workflow and start it, with data and a linked object if needed.",
              "Task inbox: gathers the tasks assigned to you and the agent proposals to validate.",
              "Workflow tracking: your instances, the steps completed and a readable log.",
              "Workflow administration: all instances, which can be cancelled, suspended or resumed.",
            ],
          ],
        },
        {
          title: "AI agents and safeguards",
          body: [
            "A step can be assigned to an agent. At the \"suggests\" level nothing is applied; at the \"acts with validation\" level the agent prepares an action that a person applies. The \"autonomous\" level is reserved for a workflow marked as low risk and evaluated. The catalogue notably offers agents for sorting mail, drafting replies, checking files and following up routing slips, as well as flows without AI.",
            "An administrator chooses the tools each workflow allows, sets cost caps and can trigger an emergency stop: no more calls to the model, and tasks go back to a person.",
          ],
        },
      ],
      modules: ["docu-flow", "docu-ged"],
      profiles: ["utilisateur", "administrateur"],
      menu: "Docu-Flow › Process › Task inbox",
      status: "deploiement",
      actions: [
        {
          title: "Create a workflow from a template or a description",
          goal: "Get a draft flow, to review before any publication.",
          input: "The choice of a catalogue template, or a description of the need in plain language.",
          output: "A draft with its assumptions and the items to complete. Nothing is published automatically.",
          prereq: "Access to workflow design.",
        },
        {
          title: "Edit and publish a workflow",
          goal: "Complete the steps, owners, thresholds and due dates, then put the flow into service.",
          input: "Steps (form, validation, decision, assignment, checklist, generation, agent) linked together.",
          output: "A published, frozen version. To change it, you create a new draft.",
        },
        {
          title: "Launch a workflow",
          goal: "Start a published flow for a specific piece of work.",
          input: "The chosen workflow, optional data and, if needed, the linked object (letter, document).",
          output: "A running instance, tracked in the Workflow tracking screen.",
          prereq: "The right to launch workflows and a published workflow.",
        },
        {
          title: "Handle a task in the inbox",
          goal: "Fill in a form, validate, reject or delegate a task assigned to you.",
          input: "The answer requested by the step, an optional comment, or the choice of another user to delegate to.",
          output: "The task is completed and the flow moves on to the next step.",
        },
        {
          title: "Validate an agent's proposal",
          goal: "Accept, edit or refuse what the agent proposes before anything takes effect.",
          output: "The proposal is shown with its explanation, sources and confidence. Refusing applies nothing.",
          prereq: "A configured agent step, and AI enabled in the settings.",
        },
        {
          title: "Track, suspend, resume or cancel an instance",
          goal: "Stay in control of a running flow.",
          output: "The steps completed, a readable log and the actions suspend, resume or cancel.",
          prereq: "Be the person who launched it, or a workflow administrator.",
        },
        {
          title: "Set agent tools, evaluation and caps",
          goal: "Frame what agents can do and spend.",
          input: "The tools allowed per workflow, evaluation sets, cost caps and the emergency stop.",
          output: "Agents limited to the allowed tools, evaluated before any autonomous level, and stoppable immediately.",
          prereq: "The right to administer workflows.",
        },
      ],
      faq: [
        {
          q: "Can an agent act without my validation?",
          a: "Not by default: the agent proposes, a person validates. The autonomous level is reserved for a workflow marked low risk by an administrator and whose step has passed its evaluation.",
        },
        {
          q: "Can I describe a workflow in plain language?",
          a: "Yes. The design screen generates a draft from a description, with its assumptions. You must review it, correct it and publish it yourself.",
        },
        {
          q: "Can workflows start automatically?",
          a: "Event triggers (letter received, document deposited, due date reached, threshold crossed) exist and appear in a workflow's page. Setting them up is confirmed in a demonstration.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "imputation-et-parapheur/imputer-un-courrier",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
    {
      slug: "recherche-ia-et-questions",
      title: "AI search and questions",
      h1: "AI search: ask your documents a question in plain language",
      metaTitle: "AI search: query your documents in plain language",
      summary:
        "Ask your documents a question in plain language: DocuPro suggests relevant passages and an answer with its cited sources, for you to check yourself.",
      intro:
        "The AI search screen complements the [multi-criteria search](/wiki/recherche-et-export/recherche-multicritere). You write a question and get either passages from documents that come close to it, or a written answer that cites its sources. Only the documents you are allowed to view are used. The answer is an aid: you check it in the cited documents.",
      enBref:
        "Two buttons: \"Search\" lists relevant passages, \"Ask the question\" writes an answer backed by clickable sources. If AI is disabled, search falls back to full text and the screen says so. Neither results nor an answer are guaranteed: the screen may report that no reliable answer was found.",
      sections: [
        {
          title: "What the screen shows",
          body: [
            [
              "Relevant passages: extracts from documents close to the question, with a relevance indicator.",
              "Answer: a written text whose numbered markers point to the cited sources.",
              "Cited sources: the document, its version and the pages concerned, with a link to open it.",
              "Example questions to get started.",
            ],
          ],
        },
        {
          title: "Limits to be aware of",
          body: [
            "The search only covers documents whose text has been indexed for AI search. AI is set up in the [AI settings](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia): when disabled, it receives no data, and masking of sensitive data is mandatory there in cloud mode.",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur", "archiviste"],
      menu: "Docu-Archives › Browse › AI search",
      status: "deploiement",
      actions: [
        {
          title: "Ask a question in plain language",
          goal: "Get a written answer drawn from your documents.",
          input: "A question, sent with the Enter key (Shift+Enter for a line break).",
          output: "An answer with its cited sources, or the message \"No reliable answer found\".",
          prereq: "AI enabled by the organisation's administrator.",
        },
        {
          title: "Search for relevant passages",
          goal: "Find the extracts of documents that come close to the meaning of your query.",
          input: "A search text and the \"Search\" button.",
          output: "A list of passages with their document, version, pages and relevance.",
        },
        {
          title: "Check the cited sources",
          goal: "Verify the answer in the original documents.",
          input: "A click on a marker in the answer or on a source.",
          output: "The cited document opens; the version and pages are shown beside it.",
        },
        {
          title: "Cancel a search in progress",
          goal: "Interrupt a request that takes a long time to answer.",
          input: "The Cancel button.",
          output: "The screen returns to its state before the request.",
        },
        {
          title: "Use full-text search when AI is disabled",
          goal: "Keep searching even without an AI model.",
          output: "Documents found by full-text search, with a message saying AI is disabled.",
          status: "disponible",
        },
      ],
      faq: [
        {
          q: "Is the AI answer reliable?",
          a: "Not by principle: it is a proposal backed by the cited sources, which you check. When no source fits, the screen says that no reliable answer was found.",
        },
        {
          q: "Can I get documents I have no right to?",
          a: "No. AI search applies the same access rights as the rest of the application: only authorised documents provide passages and sources.",
        },
        {
          q: "What happens if AI is disabled?",
          a: "The screen says so and offers full-text search results. Nothing is sent to an AI model.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "recherche-et-export/recherche-multicritere",
        "espaces-et-editeur/redaction-assistee",
      ],
    },
    {
      slug: "parametrage-de-l-ia",
      title: "AI settings",
      h1: "AI settings: mode, data masking and limits",
      metaTitle: "AI settings: mode, masking and data",
      summary:
        "Choose whether AI is disabled, local or cloud for your organisation and turn on masking of sensitive data before anything is sent to a model.",
      intro:
        "The AI settings screen, reserved for organisation administrators, decides whether AI features can be used. You choose a mode: disabled, local or cloud, then the masking of sensitive data. The provider, the models and the access point are managed by the platform operator. AI features, such as [AI search](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions), remain optional and subject to human validation.",
      enBref:
        "Three modes: Disabled (no data sent to a model), Local (a model on a local service set by the operator) and Cloud (a cloud service set by the operator, masking mandatory). Two settings are read-only: the automatic-application threshold and the analysis timeout.",
      sections: [
        {
          title: "The three modes",
          body: [
            [
              "Disabled: no data is sent to a model. AI features show that they are disabled.",
              "Local: the model runs on a local service set by the operator.",
              "Cloud: the model is a cloud service set by the operator; masking of data is mandatory.",
            ],
            "Local and cloud modes are only available if the operator has configured the corresponding service for your organisation.",
          ],
        },
        {
          title: "What AI decides, and what it does not",
          body: [
            "AI proposes; a person validates. As long as the automatic-application threshold is not set by the operator, nothing is applied without validation. Every call to a model is logged.",
          ],
        },
      ],
      modules: ["docu-ged", "socle"],
      profiles: ["administrateur"],
      menu: "Settings › Administration › AI settings",
      status: "deploiement",
      actions: [
        {
          title: "Choose the AI mode",
          goal: "Decide whether AI is disabled, local or cloud for the organisation.",
          input: "One of the three modes, with the help text of each.",
          output: "The saved mode, or a message if the operator has not yet configured the corresponding service.",
          prereq: "Be an administrator of the organisation.",
        },
        {
          title: "Turn on masking of sensitive data",
          goal: "Mask sensitive data before anything is sent to a model.",
          input: "The \"Masking of sensitive data\" switch.",
          output: "Text sent to a model is masked. In cloud mode, masking cannot be turned off.",
        },
        {
          title: "View the settings fixed by the operator",
          goal: "Know the automatic-application threshold and the analysis timeout.",
          output: "Two read-only values; to change them, contact the operator.",
        },
        {
          title: "Disable AI",
          goal: "Stop all use of AI in the organisation.",
          input: "The \"Disabled\" mode, then save.",
          output: "No data is sent to a model; AI screens show that it is disabled.",
        },
      ],
      faq: [
        {
          q: "Who chooses the AI provider and models?",
          a: "The platform operator. The organisation's administrator only chooses the mode and the masking.",
        },
        {
          q: "Does AI apply changes on its own?",
          a: "Not by default. As long as the operator has not defined an automatic-application threshold, every proposal waits for a person's validation.",
        },
        {
          q: "Which features depend on this setting?",
          a: "[AI search](/wiki/connecteurs-workflows-et-ia/recherche-ia-et-questions), the agents of [Docu-Flow workflows](/wiki/connecteurs-workflows-et-ia/workflows-docu-flow) and other optional extraction features.",
        },
      ],
      related: [
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
        "connecteurs-workflows-et-ia/workflows-docu-flow",
        "gouvernance-et-securite/nettoyage-et-gouvernance",
      ],
    },
  ],
};
