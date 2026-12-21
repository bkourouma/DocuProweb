import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "tableaux-de-bord",
  title: "Dashboards and notifications",
  metaTitle: "Dashboards and notifications for archives and mail",
  summary:
    "Run your archive holdings and your mail with customizable dashboards, and stay informed through in-app notifications and, if configured, e-mails.",
  intro:
    "DocuPro offers two dashboards: one for the archive holdings, one for mail. Each is made of widgets that every user can move, add or reset. Notifications complete these views: they tell the people concerned about a routing, a deadline or a decision, in the application and, if the channel is configured, by e-mail.",
  features: [
    {
      slug: "tableau-de-bord-archives",
      title: "Archives dashboard",
      h1: "Archives dashboard: indicators for your document holdings",
      metaTitle: "Archives dashboard: holdings indicators",
      summary:
        "Follow your archive holdings by type, folder and classification plan over the period you choose, with a widget layout specific to each user.",
      intro:
        "The Docu-Archives dashboard gives an overview of the holdings: number of archived documents, breakdown by type, by folder and by classification plan, and growth over the period. Each user builds their own page by moving, adding or removing widgets. The figures rely on documents coming from [batch acquisition](/wiki/acquisition-et-ocr/acquisition-par-lot).",
      enBref:
        "A period to choose, widgets to read the holdings, and a layout that each person customizes. An explicit edit mode prevents moving a widget by mistake. A button restores the original layout.",
      sections: [
        {
          title: "The available widgets",
          body: [
            [
              "Indicators: archived documents, document types and folders.",
              "By document type: how the holdings break down by type.",
              "By folder: the documents filed in each folder.",
              "By classification plan: the volume per element of the plan.",
              "Holdings growth: the cumulative holdings over the period.",
            ],
            "The widgets offered depend on your rights. A welcome banner offers shortcuts to start an acquisition or search for a document.",
          ],
        },
        {
          title: "Customizing the layout",
          body: [
            "Outside edit mode, the grid is locked. The Customize button opens edit mode: you drag a widget's header to move it, its bottom-right corner to resize it, and you can also use the Move up and Move down buttons from the keyboard. Save keeps your version, Cancel discards it.",
          ],
        },
      ],
      modules: ["docu-archives"],
      profiles: ["utilisateur", "archiviste", "administrateur"],
      menu: "Docu-Archives › Browse › Dashboards",
      status: "disponible",
      actions: [
        {
          title: "Choose the displayed period",
          goal: "Restrict the figures to the period you care about.",
          input:
            "A preset (today, 7 days, 30 days, month, quarter, year) or custom start and end dates. The default period is 30 days.",
          output: "All widgets recalculate over the chosen period.",
        },
        {
          title: "Read the holdings indicators",
          goal: "Know at a glance the size and structure of the holdings.",
          output:
            "The number of archived documents, document types and folders, then the breakdowns by type, by folder and by classification plan.",
        },
        {
          title: "Follow the growth of the holdings",
          goal: "See how the holdings accumulate over the period.",
          output: "A chart of the cumulative holdings.",
        },
        {
          title: "Customize the layout",
          goal: "Build a dashboard suited to how you work.",
          input:
            "Edit mode: move, resize, then Save or Cancel. If you leave without saving, the application asks for confirmation.",
          output: "Your layout is kept for your account.",
        },
        {
          title: "Add a widget",
          goal: "Show an indicator that is missing from your dashboard.",
          input: "The Add a widget button, then a choice from the catalog.",
          output: "The widget is added to the grid.",
        },
        {
          title: "Reset the layout",
          goal: "Return to the delivered layout and follow its future changes.",
          input: "The Reset button, then confirmation.",
          output: "The default layout is restored.",
        },
      ],
      faq: [
        {
          q: "Does every user see the same dashboard?",
          a: "No. The layout is personal: everyone moves, adds or removes widgets without changing other people's page.",
        },
        {
          q: "How do I get the original layout back?",
          a: "Enter edit mode, then use Reset. The delivered layout is restored after confirmation.",
        },
      ],
      related: [
        "tableaux-de-bord/tableau-de-bord-courriers",
        "recherche-et-export/recherche-multicritere",
        "acquisition-et-ocr/acquisition-par-lot",
      ],
    },
    {
      slug: "tableau-de-bord-courriers",
      title: "Mail dashboard",
      h1: "Mail dashboard: delays, queues and turnaround times",
      metaTitle: "Mail dashboard: delays, queues and turnaround times",
      summary:
        "Run your mail: overdue alerts, work queues, flow, breakdown, turnaround times and workload per agent and department, in a customizable dashboard.",
      intro:
        "The Docu-Courriers dashboard helps the mail registry and managers steer the mail flow. It gathers widgets: alerts, work queues, summary, flow, breakdown, delays, turnaround times, workload and data hygiene. What you see depends on your [follow-up permissions](/wiki/gouvernance-et-securite/permissions-de-suivi-courrier): without them, the dashboard stays empty.",
      enBref:
        "Nine widgets to watch delays, queues, flow and workload. The scope follows from your follow-up permissions and cannot be changed on screen. As with archives, the layout is customized per user.",
      sections: [
        {
          title: "The widgets",
          body: [
            [
              "Alerts: overdue mail, overdue routings and mail with no routing.",
              "Queues: the work queues, with the scope granted to you.",
              "Summary: mail registered, archived, in progress and processing time, with a breakdown by type.",
              "Flow: incoming and outgoing over the period, and cumulative backlog.",
              "Breakdown: by type, status, correspondent and department. The « not specified » share remains visible and is not folded into « Other ».",
              "Delays: deadline stages, age of pending mail and the oldest overdue items.",
              "Turnaround times: median time and compliance with the configured follow-up deadlines. Mail with no follow-up duration is left out of the calculation.",
              "Workload: open, processed and overdue mail per agent and per department.",
              "Hygiene: data entry and configuration defects that skew the other indicators.",
            ],
          ],
        },
        {
          title: "An empty dashboard is normal without a follow-up permission",
          body: [
            "As long as no follow-up permission is granted to your role, the screen shows « No follow-up scope has been granted to you » and stays empty. An administrator can grant follow-up of all mail or only of your routings, from role management.",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["bureau-ordre", "direction", "destinataire", "administrateur"],
      menu: "Docu-Courriers › Track › Dashboard",
      status: "disponible",
      actions: [
        {
          title: "Read the alerts",
          goal: "Spot first what needs action: delays and mail with no routing.",
          output:
            "Three counters: overdue mail, overdue routings, mail with no routing. A message reassures you when there is no alert.",
        },
        {
          title: "Follow the work queues",
          goal: "See what is waiting to be processed within your scope.",
          output:
            "The queues with the number of items and the age of the oldest. The scope shown (all mail or the mail where you are assigned) follows from your permissions.",
        },
        {
          title: "Analyze flow and breakdown",
          goal: "Understand what comes in, what goes out and how mail is distributed.",
          input: "The period chosen at the top of the screen.",
          output:
            "Mail registered, archived and in progress, the flow by period and the breakdowns by type, status, correspondent and department.",
        },
        {
          title: "Monitor delays and turnaround times",
          goal: "Anticipate deadlines and measure processing speed.",
          output:
            "The deadline stages, the oldest overdue items (a row opens on click) and the median processing time.",
        },
        {
          title: "Measure workload per agent and department",
          goal: "Balance work between people and departments.",
          output:
            "For each agent and department, the open, processed and overdue mail, and the median time.",
        },
        {
          title: "Check data hygiene",
          goal: "Fix the data entry defects that degrade the indicators.",
          output:
            "The list of defects detected, or a message saying none was found. Details expand on demand.",
        },
        {
          title: "Customize the dashboard",
          goal: "Build your page: move, add, remove or reset widgets.",
          input:
            "The Customize button, then Add a widget, Reset, Save or Cancel.",
          output: "Your layout is kept for your account.",
        },
      ],
      faq: [
        {
          q: "Why is my mail dashboard empty?",
          a: "No follow-up permission is granted to your role. Ask an administrator to give you follow-up of all mail or of your routings.",
        },
        {
          q: "Can I widen the scope from the screen?",
          a: "No. The scope follows from your follow-up permissions: it cannot be changed from the dashboard.",
        },
      ],
      related: [
        "gouvernance-et-securite/permissions-de-suivi-courrier",
        "imputation-et-parapheur/suivi-et-validation",
        "imputation-et-parapheur/rappels-et-echeances",
      ],
    },
    {
      slug: "notifications",
      title: "Notifications",
      h1: "Notifications: in-app bell and e-mails",
      metaTitle: "Notifications: in-app bell and DocuPro e-mails",
      summary:
        "Get alerted about routings, mail deadlines and decisions: a bell in the application and, if the e-mail channel is configured, e-mails as well.",
      intro:
        "Notifications alert the people concerned without their having to watch the screens. They appear in a bell at the top of the application and, if your organization has set up e-mail sending, they are also sent by e-mail. They notably accompany [mail routing](/wiki/imputation-et-parapheur/imputer-un-courrier) and [reminders and deadlines](/wiki/imputation-et-parapheur/rappels-et-echeances).",
      enBref:
        "A bell with a badge of unread notifications, a drop-down list and a « read » marker. E-mails are added only if the channel is configured. Without it, notifications stay in the application.",
      sections: [
        {
          title: "When are you notified?",
          body: [
            [
              "On a mail routing, when a mail item is for you or you are copied.",
              "When a routing is processed: the person who routed it is informed.",
              "As a mail deadline approaches, and when it has passed.",
              "On a management validation, a reply sent or an acknowledgment received.",
              "On a decision about an access request.",
            ],
          ],
        },
        {
          title: "In the application and by e-mail",
          body: [
            "The bell always works. E-mail is an optional channel: as long as sending is not configured for your organization, only in-app notifications go out. The identity shown in e-mails (name, contact details, logo) is set in [identity and e-mails](/wiki/administration-et-utilisateurs/identite-et-e-mails).",
          ],
        },
      ],
      modules: ["socle", "docu-courriers"],
      profiles: ["utilisateur", "destinataire", "bureau-ordre", "administrateur"],
      menu: "Top bar › Notifications",
      status: "disponible",
      actions: [
        {
          title: "Open the notifications bell",
          goal: "Read your latest notifications.",
          output:
            "A drop-down list, with a badge showing the number of unread notifications. A message appears when there are none.",
        },
        {
          title: "Mark a notification as read",
          goal: "Remove a handled notification from your counter.",
          input: "A click on the notification.",
          output: "The badge goes down by one.",
        },
        {
          title: "Mark everything as read",
          goal: "Clear the unread counter in one gesture.",
          input: "The Mark all as read button.",
          output: "All your notifications are marked as read.",
        },
        {
          title: "Receive a notification by e-mail",
          goal: "Be alerted even without opening the application.",
          prereq:
            "The e-mail channel is configured for the organization and your account has an e-mail address.",
          output:
            "An e-mail in your organization's colors, in addition to the in-app notification.",
        },
      ],
      faq: [
        {
          q: "Why am I not receiving e-mails?",
          a: "The e-mail channel is optional. If it is not configured for your organization, only in-app notifications go out. Your administrator can check.",
        },
        {
          q: "Do notifications only concern mail?",
          a: "They mostly accompany mail: routings, deadlines, validations. They also cover decisions on access requests.",
        },
      ],
      related: [
        "imputation-et-parapheur/imputer-un-courrier",
        "imputation-et-parapheur/rappels-et-echeances",
        "administration-et-utilisateurs/identite-et-e-mails",
      ],
    },
  ],
};
