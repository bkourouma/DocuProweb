import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "imputation-et-parapheur",
  title: "Mail routing and in-tray",
  metaTitle: "Mail routing and electronic in-tray (parapheur)",
  summary:
    "Check incoming mail, route it, follow deadlines and get it approved: the routing and in-tray circuit of Docu-Courriers.",
  intro:
    "Once registered, a mail item travels between those who must check it, handle it or approve it. Docu-Courriers organises this circuit with work queues: \"Incoming mail\" for the main recipient, \"Assigned mail\" for each person concerned, \"Mail tracking\" for deadlines and \"Approval\" for management. Automatic reminders warn you as the due date approaches.",
  features: [
    {
      slug: "controle-des-courriers-arrives",
      title: "Checking incoming mail",
      h1: "Check the incoming mail addressed to you",
      metaTitle: "Checking incoming mail as the main recipient",
      summary:
        "The \"Incoming mail\" queue lists mail addressed to you as main recipient and awaiting approval, with its deadline.",
      intro:
        "The \"Courriers arrivés\" screen is the inbox of the main recipient named at registration. It only shows mail addressed to you, as long as it is not yet approved. The check has no dedicated button: as soon as you route the item, it is approved and leaves the queue.",
      enBref:
        "Only mail for which you are the main recipient appears here. Open one, read it, then [route it](/wiki/imputation-et-parapheur/imputer-un-courrier): it is then approved automatically. The deadline is visible from the list.",
      modules: ["docu-courriers"],
      profiles: ["destinataire"],
      menu: "Docu-Courriers › Process › Incoming mail",
      status: "disponible",
      actions: [
        {
          title: "View the incoming mail queue",
          goal: "See the mail awaiting your check.",
          output:
            "A list with registration number, subject, direction, correspondent, recipient and due date. Late items on the page are flagged.",
          prereq:
            "The mail was registered with you (or your role) as recipient.",
        },
        {
          title: "Open a mail record",
          goal: "Read the mail and its files before deciding.",
          output:
            "The full-page record, with the \"Courrier\", \"Imputations\" and \"Fichiers\" tabs.",
        },
        {
          title: "Route the mail to approve it",
          goal: "Hand the mail to one or more people, which approves it.",
          input: "A role, one or more recipients and a routing type.",
          output:
            "The mail is approved automatically and leaves the \"Incoming mail\" queue. It does not come back.",
        },
        {
          title: "Spot urgent mail",
          goal: "Prioritise by due date.",
          output:
            "The deadline is displayed from the list, without opening each record.",
        },
      ],
      faq: [
        {
          q: "Can a colleague see my mail to check?",
          a: "No. This is not a shared queue: an item only appears for its main recipient.",
        },
        {
          q: "Where is the \"Approve\" button?",
          a: "There is none: the check is done by routing the mail. Routing approves it and removes it from the queue.",
        },
      ],
      related: [
        "imputation-et-parapheur/imputer-un-courrier",
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "imputation-et-parapheur/parapheur",
      ],
    },
    {
      slug: "imputer-un-courrier",
      title: "Route a mail item",
      h1: "Route a mail item: routing types and routing slip",
      metaTitle: "Mail routing: types and routing slip",
      summary:
        "Route a mail item to one or more people with a routing type, a deadline and instructions, then print the routing slip.",
      intro:
        "Routing (imputation) hands a mail item to a person: for handling, for approval, for follow-up or in copy. You choose a role, the recipients, a routing type, an optional deadline and instructions. Each routing stays visible and dated on the mail record, and a routing slip can be printed or downloaded.",
      enBref:
        "Four routing types are provided by the system, others can be configured. A routing is created from the record's \"Imputations\" tab. The routing slip summarises the mail's circuit.",
      sections: [
        {
          title: "Routing types",
          body: [
            [
              "Validation DG: asks for the Director General's approval.",
              "Pour Suivi (for follow-up): the mail is meant to be followed.",
              "Validation Direction: asks for management's approval.",
              "En Copie (in copy): information only, no handling expected; this is the type applied to people in copy at registration.",
            ],
            "These four system types must not be disabled. Other types are created in the [mail settings](/wiki/administration-et-utilisateurs/parametrage-des-courriers). A type's \"Follow-up\" option means the routing is considered processed as soon as its recipient reads the mail.",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["destinataire", "direction"],
      menu: "Docu-Courriers › Process › Incoming mail",
      status: "disponible",
      actions: [
        {
          title: "Add a routing",
          goal: "Hand the mail to one or more people.",
          input:
            "A role, one or more recipients of that role (list of active users), a routing type, an optional deadline and handling instructions.",
          output:
            "One routing per recipient, visible in the \"Imputations\" tab with its \"Pending\" state.",
        },
        {
          title: "Request a DG or Management approval",
          goal: "Have the mail approved by the Director General or by management.",
          input: "The routing type \"Validation DG\" or \"Validation Direction\".",
          output:
            "The approval request is carried by the routing. The DG approval is recorded from the mail record, after confirmation, and cannot be withdrawn from the application.",
        },
        {
          title: "Put people in copy",
          goal: "Inform without requesting any handling.",
          input:
            "The \"En Copie\" type, or the \"Copy\" list of the registration form.",
          output: "The people concerned receive the mail for information.",
        },
        {
          title: "Process or delete a routing",
          goal: "Close a completed routing, or remove one made by mistake.",
          output:
            "A processed routing moves to the \"Processed\" state with its date. Deletion asks for confirmation.",
        },
        {
          title: "Generate the routing slip",
          goal: "Get a document summarising the mail and its routings.",
          output:
            "From \"Mail tracking\", a \"Routing slip\" window opens: you can print it or download it as DOCX. Its history lists the mail's dated actions.",
        },
        {
          title: "Configure routing types",
          goal: "Adapt the available types to your organisation.",
          input:
            "The label of a new type and its \"Follow-up\" option, in the administration area.",
          output: "The type appears in the routing form's list.",
          prereq: "Administration rights over mail settings.",
          profiles: ["administrateur"],
        },
      ],
      faq: [
        {
          q: "Can I route to several people at once?",
          a: "Yes. The form accepts one or more recipients for the same role and creates one routing per person.",
        },
        {
          q: "What is the \"Follow-up\" option of a type for?",
          a: "It avoids manual handling: a routing of that type is processed automatically when the recipient reads the mail.",
        },
        {
          q: "Can I create my own routing types?",
          a: "Yes, in the administration area. The four system types stay in place and must not be disabled.",
        },
      ],
      related: [
        "imputation-et-parapheur/controle-des-courriers-arrives",
        "imputation-et-parapheur/suivi-et-validation",
        "administration-et-utilisateurs/parametrage-des-courriers",
      ],
    },
    {
      slug: "parapheur",
      title: "In-tray (parapheur)",
      h1: "In-tray: your work queue of routed mail",
      metaTitle: "Electronic in-tray (parapheur): routed mail",
      summary:
        "The Docu-Courriers in-tray is your personal work queue: the mail entrusted to you for handling, reply or opinion.",
      intro:
        "The \"Courriers Imputés\" screen is your in-tray (parapheur). It gathers the mail entrusted to you, with the due date visible from the list so you can prioritise. Each row opens the mail record, where you handle your routing.",
      enBref:
        "A personal work queue, with no filter to set. Mail is listed with its due date. You open the record, handle it, and the routing moves to \"Processed\".",
      modules: ["docu-courriers"],
      profiles: ["destinataire", "direction"],
      menu: "Docu-Courriers › Process › Assigned mail",
      status: "disponible",
      actions: [
        {
          title: "View your work queue",
          goal: "See all the mail routed to you.",
          output:
            "The list with number, subject, direction, correspondent, recipient and due date. The screen says how many items on the page are late.",
        },
        {
          title: "Open a mail item to handle",
          goal: "Read the mail, its instructions and its files.",
          output:
            "The full-page record, with the mail preview and the routing instructions.",
        },
        {
          title: "Process your routing",
          goal: "Indicate that your part of the work is done.",
          output: "The routing moves to the \"Processed\" state with its date.",
        },
        {
          title: "Record the reply",
          goal: "Note that the reply to the mail has been given.",
          output:
            "The mail carries the reply-recorded mark, with a dated trace in its history.",
        },
      ],
      faq: [
        {
          q: "How does it differ from \"Incoming mail\"?",
          a: "\"Incoming mail\" is for the main recipient before approval. The in-tray gathers the mail routed to you afterwards.",
        },
        {
          q: "Does the in-tray replace paper?",
          a: "It replaces the circulation of the paper file with a digital work queue: the scanned mail, its instructions and its deadline can be consulted from the record.",
        },
      ],
      related: [
        "imputation-et-parapheur/suivi-et-validation",
        "imputation-et-parapheur/rappels-et-echeances",
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
      ],
    },
    {
      slug: "suivi-et-validation",
      title: "Follow-up and approval",
      h1: "Follow-up of mail in progress and management approval",
      metaTitle: "Mail follow-up and management approval",
      summary:
        "Follow mail in progress with its deadlines, open the routing slip, then get items approved and mark them as processed in bulk.",
      intro:
        "Two screens complete the circuit. \"Mail tracking\" lists mail in progress with its deadlines, to steer and chase. \"Approval\" shows mail checked but not yet processed: management can mark several as processed in a single action.",
      enBref:
        "Follow-up gives the overall view of open mail. Approval is used to close mail: multiple selection, confirmation, then routings closed. The scope of follow-up depends on your role's rights.",
      sections: [
        {
          title: "Who sees what in follow-up",
          body: [
            [
              "Permanent follow-up gives access to all mail in progress.",
              "Follow-up limited to routed mail only shows items where you hold a routing.",
              "Without either permission, the screen is not accessible.",
            ],
            "The scope is set by the server according to your role: it cannot be changed on screen. See [mail follow-up permissions](/wiki/gouvernance-et-securite/permissions-de-suivi-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "direction", "destinataire"],
      menu: "Docu-Courriers › Track › Mail tracking",
      status: "disponible",
      actions: [
        {
          title: "Follow mail in progress",
          goal: "See unprocessed mail with its due date.",
          output:
            "A paginated list, with late items flagged, and access to each mail record.",
        },
        {
          title: "Open the routing slip",
          goal: "Get the summary of a mail item and its routings.",
          output:
            "A \"Routing slip\" icon on each row opens a preview to print or download.",
        },
        {
          title: "View mail awaiting approval",
          goal: "See checked mail that has not yet been processed.",
          output: "The list on the \"Approval\" screen, with a mail preview on click.",
          profiles: ["direction"],
        },
        {
          title: "Mark mail as processed",
          goal: "Close several items in a single operation.",
          input: "Tick one or more items, then \"Mark as processed\".",
          output:
            "After confirmation, routings are closed and the items leave the active queues. They cannot be reopened from the application.",
          profiles: ["direction"],
        },
        {
          title: "Mark an item as processed from its record",
          goal: "Close a single item in one click.",
          output: "The mail is marked as processed, with no extra confirmation.",
        },
      ],
      faq: [
        {
          q: "Can \"Mark as processed\" be undone?",
          a: "No, not from the application. That is why bulk approval asks for confirmation.",
        },
        {
          q: "Why don't I see all the mail in follow-up?",
          a: "Your role may be limited to the mail routed to you. An administrator can grant it follow-up of all mail.",
        },
      ],
      related: [
        "imputation-et-parapheur/rappels-et-echeances",
        "tableaux-de-bord/tableau-de-bord-courriers",
        "gouvernance-et-securite/permissions-de-suivi-courrier",
      ],
    },
    {
      slug: "rappels-et-echeances",
      title: "Reminders and deadlines",
      h1: "Automatic reminders and mail deadlines",
      metaTitle: "Mail reminders and deadlines: alerts",
      summary:
        "Docu-Courriers warns you as a mail due date or a routing deadline approaches, without flooding you with reminders.",
      intro:
        "Each mail item can have a due date, and each routing a deadline. Docu-Courriers warns you in stages, before and after the deadline passes. The banner on the record and the reminders sent announce the same stage on the same day.",
      enBref:
        "A banner on the mail record announces the deadline as it approaches, on the day, then the delay. Automatic reminders are sent at those same moments. A minimum interval between two routing reminders prevents excess messages.",
      sections: [
        {
          title: "Alert stages",
          body: [
            [
              "First alert: the deadline is approaching.",
              "Reminder: the deadline is close.",
              "Last chance: the deadline is tomorrow.",
              "Urgent: the deadline is today.",
              "Overdue: the deadline has passed.",
            ],
            "Between two stages, nothing is displayed or sent, on purpose. A processed item no longer shows any alert.",
          ],
        },
      ],
      modules: ["docu-courriers", "socle"],
      profiles: ["destinataire", "bureau-ordre", "direction"],
      menu: "Docu-Courriers › Track › Mail tracking",
      status: "disponible",
      actions: [
        {
          title: "Set a due date",
          goal: "Give the mail a deadline.",
          output:
            "The due date appears in the lists and triggers the alert stages.",
        },
        {
          title: "Set a routing deadline",
          goal: "Ask for handling before a given date.",
          input: "A date in the \"Deadline\" field of the routing form.",
          output:
            "The recipient is warned as the deadline of their routing approaches.",
        },
        {
          title: "Read the deadline banner",
          goal: "Know where the mail stands.",
          output:
            "The banner says for example \"Deadline tomorrow\" or \"Deadline passed\", with the date and the number of days overdue.",
        },
        {
          title: "Receive automatic reminders",
          goal: "Be warned without watching the lists.",
          output:
            "Reminders are sent at the alert stages. A minimum interval between two reminders for the same routing limits repeated chasing.",
        },
        {
          title: "Spot late items in the queues",
          goal: "Handle what is late first.",
          output:
            "The work queues show the due date and the delay, and flag the number of late items on the page.",
        },
      ],
      faq: [
        {
          q: "Why am I not warned every day?",
          a: "Alerts follow precise stages, to avoid multiplying messages. Between two stages, the system stays silent on purpose.",
        },
        {
          q: "Do reminders continue after handling?",
          a: "No. A processed item no longer shows any alert, because its deadline no longer binds anyone.",
        },
      ],
      related: [
        "imputation-et-parapheur/suivi-et-validation",
        "tableaux-de-bord/notifications",
        "courriers-bureau-d-ordre/fiche-d-un-courrier",
      ],
    },
  ],
};
