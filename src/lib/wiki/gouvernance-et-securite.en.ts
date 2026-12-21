import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "gouvernance-et-securite",
  title: "Governance and document security",
  metaTitle: "Document security: access rights, confidentiality, integrity",
  summary:
    "Rights by document type, access per document, confidentiality levels, integrity and sealing, assisted cleanup and mail follow-up permissions.",
  intro:
    "In DocuPro, document security answers two separate questions: who can see a document, and what can they do with it once they see it. Confidentiality filters access; permission levels grade actions. On top of this come file integrity checks, an assisted cleanup that proposes but never deletes, and the permissions that bound mail follow-up.",
  features: [
    {
      slug: "droits-par-type-de-document",
      title: "Rights by document type",
      h1: "Rights by document type: per user and per role",
      metaTitle: "Rights by document type: user and role permissions",
      summary:
        "Grant a permission level on one or more document types to named users or to whole roles, review the rights granted, then remove them in one click.",
      intro:
        "Rights by document type determine what a person can do on every document of a type: read, edit, administer or manage the lifecycle. They are granted to named users or, more simply, to whole roles. They add to [confidentiality](/wiki/gouvernance-et-securite/confidentialite), which first decides whether the document is visible.",
      enBref:
        "Two identical screens: one for users, one for roles. You choose recipients, document types and a permission level. The list of rights is grouped by recipient, with removal one at a time or in bulk.",
      sections: [
        {
          title: "The permission levels",
          body: [
            [
              "Consultation: read the record and the file.",
              "Modification: in addition, index and edit metadata.",
              "Administration: in addition, manage the document's access.",
              "Records management (Archivistique): in addition, the document's lifecycle and the integrity seal.",
            ],
            "Denial is not a level you grant: the absence of a right already means no access. A person's effective level is calculated by the application from their rights. It governs indexing, access management and the lifecycle.",
          ],
        },
      ],
      modules: ["socle", "docu-archives"],
      profiles: ["administrateur"],
      menu: "Settings › Document security › Document type security by user / by role",
      status: "disponible",
      actions: [
        {
          title: "Grant a right to users",
          goal: "Give named people a permission level on document types.",
          input:
            "One or more users, one or more document types and a permission level.",
          output:
            "A right for each user and type combination. A message confirms the number of rights granted.",
        },
        {
          title: "Grant a right to roles",
          goal: "Give the same level to every member of a role, without handling accounts one by one.",
          input: "One or more roles, one or more document types and a level.",
          output: "A right for each role and type combination.",
        },
        {
          title: "Enter an optional period",
          goal: "Keep a record of the start and end of a right.",
          input: "A start date and an end date, both optional.",
          output: "The period appears in the list of rights. Without dates, it shows « No limit ».",
        },
        {
          title: "View the rights granted",
          goal: "See who has which level on which document type.",
          output:
            "A list grouped by recipient, with the number of rights, then the detail: document type, level and period.",
        },
        {
          title: "Remove a right or all of a recipient's rights",
          goal: "Take back an access that is no longer needed.",
          input: "The Remove button on a row, or Remove all on the recipient, then confirmation.",
          output: "The recipient loses access to the types concerned.",
        },
      ],
      faq: [
        {
          q: "What is the difference between granting to a user and to a role?",
          a: "A right by role applies to everyone who holds that role; a right by user targets a named person. The first is simpler to maintain for a whole department.",
        },
        {
          q: "Can I explicitly forbid a document type?",
          a: "There is no denial right to grant: a person with no right on a type has no access to it. Simply do not give one, or remove the right.",
        },
      ],
      related: [
        "gouvernance-et-securite/droits-par-document",
        "gouvernance-et-securite/confidentialite",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
    {
      slug: "droits-par-document",
      title: "Rights by document",
      h1: "Rights by document: access by user and by profile",
      metaTitle: "Rights by document: access by user and profile",
      summary:
        "Grant or remove named access on one specific document from its record, using the Access by user and Access by profile tabs of the document record.",
      intro:
        "When a right by document type is too broad, a document's record lets you grant access to a single document. Two tabs share the task: access by user for a named person, access by profile for a group. Type-level rights are managed in [rights by document type](/wiki/gouvernance-et-securite/droits-par-type-de-document).",
      enBref:
        "From a document's record, two tabs list explicit access and let you add or remove it. The chosen level ranges from consultation to administration. A badge on the record reminds you of your effective rights on the document.",
      sections: [
        {
          title: "How rights combine",
          body: [
            "A person's effective level is the highest of their applicable rights: rights on the document itself, named or through their profile, and rights on the document's type. The creator of a document has at least the modification level.",
          ],
        },
      ],
      modules: ["socle", "docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Docu-Archives › Browse › Search › document record › Access by user / Access by profile",
      status: "disponible",
      actions: [
        {
          title: "Open a document's access tabs",
          goal: "See who has an explicit right on the document.",
          output:
            "Two lists: named rights and rights by profile, with the level, the grant date and the period.",
          prereq: "You can open the document's record.",
          profiles: ["utilisateur", "archiviste", "administrateur"],
        },
        {
          title: "Grant access to a user",
          goal: "Give a person a permission level on this document only.",
          input:
            "The user, the level, and if needed a start and end date.",
          output: "A message confirms the right is granted and the list updates.",
          prereq: "A permission level sufficient to manage the document's access (Administration level).",
        },
        {
          title: "Grant access to a profile",
          goal: "Give a level to a whole group for this document.",
          input: "The profile, the level and, if needed, a period.",
          output: "The right is added to the Access by profile tab.",
          prereq: "A permission level sufficient to manage the document's access (Administration level).",
        },
        {
          title: "Remove access",
          goal: "Take back a right granted on a document.",
          input: "The Remove button on the row, then confirmation.",
          output:
            "The person or profile loses named access to this document. Their rights by document type are unchanged.",
        },
      ],
      faq: [
        {
          q: "Where do I manage rights on all documents of a type?",
          a: "In document security administration, with the rights by document type. The tabs on a record only manage the open document.",
        },
        {
          q: "Why are the buttons inactive?",
          a: "Because your level on this document does not allow you to manage its access. The Administration level is required.",
        },
      ],
      related: [
        "gouvernance-et-securite/droits-par-type-de-document",
        "gouvernance-et-securite/confidentialite",
        "recherche-et-export/fiche-d-un-document",
      ],
    },
    {
      slug: "confidentialite",
      title: "Confidentiality",
      h1: "Document confidentiality: levels and clearances",
      metaTitle: "Confidentiality: levels and user clearances",
      summary:
        "Define confidentiality levels ordered from most open to most closed, then clear your users in bulk so that each person sees the right documents.",
      intro:
        "Confidentiality decides whether a person can see a document. You define a scale of levels, from most open to most closed, then give each user a clearance. A document classified at a level is only visible to people cleared at least to that level. Once the document is visible, [rights by document type](/wiki/gouvernance-et-securite/droits-par-type-de-document) specify what can be done with it.",
      enBref:
        "Two screens: one to define the levels, one to clear users in bulk. The order of the levels carries the access rule. Search applies the same rule as opening a record.",
      sections: [
        {
          title: "The access rule",
          body: [
            [
              "A document with no confidentiality level is not filtered by this rule.",
              "A classified document is only visible to a person whose clearance is at least equal to its level.",
              "A person with no clearance reaches no classified document.",
              "The creator of a document can always open it. Administrators and the scanning workstation are not blocked by this rule.",
            ],
            "Search applies the same comparison as opening a record: lists do not reveal what the record refuses to open.",
          ],
        },
      ],
      modules: ["socle", "docu-archives"],
      profiles: ["administrateur"],
      menu: "Settings › Document security › Confidentiality levels / User confidentiality",
      status: "disponible",
      actions: [
        {
          title: "Define the confidentiality levels",
          goal: "Create the scale of levels, from most open to most closed.",
          input: "The label of each level (for example « Confidential »).",
          output:
            "A level added at the end of the scale, with its rank. The rank cannot be changed after creation.",
        },
        {
          title: "Rename or deactivate a level",
          goal: "Evolve the list without breaking what exists.",
          input: "The label edited in place, or deactivation with confirmation.",
          output:
            "The level is renamed or deactivated. Before deactivating a level, check which documents carry it.",
        },
        {
          title: "Clear users",
          goal: "Give several accounts the same clearance level in a single operation.",
          input:
            "A selection of users, the level to apply and confirmation. A search field filters the display.",
          output:
            "The existing clearance is replaced. A message shows the accounts changed.",
        },
        {
          title: "Remove a clearance",
          goal: "Remove from accounts all access to classified documents.",
          input: "No level chosen, then confirmation.",
          output:
            "These accounts no longer reach any document carrying a confidentiality level. The confirmation states this consequence.",
        },
        {
          title: "Classify a document",
          goal: "Give a document a confidentiality level.",
          output:
            "The level appears on the document's record. It can also be proposed by default according to the document type.",
          profiles: ["archiviste", "administrateur"],
        },
      ],
      faq: [
        {
          q: "What is the difference between confidentiality and rights by type?",
          a: "Confidentiality answers « can I see this document? ». Rights by type answer « what can I do with it? ». The two combine.",
        },
        {
          q: "What happens if I remove a user's clearance?",
          a: "They no longer reach any classified document. The application reminds you in the confirmation before applying.",
        },
      ],
      related: [
        "gouvernance-et-securite/droits-par-type-de-document",
        "gouvernance-et-securite/droits-par-document",
        "gouvernance-et-securite/nettoyage-et-gouvernance",
      ],
    },
    {
      slug: "integrite-et-scellement",
      title: "Integrity and sealing",
      h1: "Integrity and sealing of archived documents",
      metaTitle: "Integrity and sealing of archived documents",
      summary:
        "Check that archived files have not changed: fingerprint, integrity verification, sealing and a holdings report listing non-compliant documents.",
      intro:
        "An archived file must stay identical to the one that was deposited. For this, DocuPro calculates a fingerprint from each file's content: if the file changes, the fingerprint no longer matches. Sealing adds a server signature and date. A holdings integrity screen gives the report for the whole collection, and each document's record gives the detail for one item.",
      enBref:
        "A fingerprint makes the file verifiable; the check re-reads the archived file and compares it. Sealing signs and dates the document. The Collection integrity screen checks and seals in batches, and lists non-compliant documents.",
      sections: [
        {
          title: "Four notions to tell apart",
          body: [
            [
              "Fingerprint set: a code calculated from the file's content. It makes the file measurable.",
              "Verified document: the archived file has been re-read and its fingerprint compared. This is the figure that says what has really been checked.",
              "Non-compliant: the fingerprint no longer matches. The document's integrity is not guaranteed.",
              "Sealed document: signed and dated by the server. A seal cannot be undone from the application.",
            ],
          ],
        },
      ],
      modules: ["docu-archives", "socle"],
      profiles: ["archiviste", "administrateur"],
      menu: "Docu-Archives › Control › Collection integrity",
      status: "disponible",
      actions: [
        {
          title: "Read the holdings report",
          goal: "Know how many documents are measurable, verified, non-compliant and sealed.",
          output:
            "Indicators: documents in the holdings, fingerprints set, verified documents, non-compliant and sealed documents. If the indicators cannot be loaded, the screen says so instead of showing a false zero.",
        },
        {
          title: "Check the whole holdings",
          goal: "Re-read the archived files and compare their fingerprint.",
          input:
            "The Check the whole holdings button. The check runs in batches, never-checked documents first. You can stop it after the current batch.",
          output:
            "A report: documents checked, compliant and non-compliant. What has already been checked remains valid if you stop.",
        },
        {
          title: "Review non-compliant documents",
          goal: "Find the items whose integrity is no longer guaranteed.",
          output:
            "A table with the document (link to its record), the date of the finding and the « Integrity not guaranteed » status.",
        },
        {
          title: "Seal unsealed documents",
          goal: "Sign and date the documents that have not been yet.",
          input: "The Seal unsealed documents button, then confirmation.",
          output:
            "Each document receives a server signature and date. Sealing is automatic on acquisition and on indexing validation, for recent documents.",
        },
        {
          title: "Verify a document's integrity",
          goal: "Check a single item from its record.",
          input:
            "The Security and compliance tab, then Verify now; Apply the seal or Renew the seal to seal it.",
          output:
            "The file's state (compliant, non-compliant, file missing) and the seal's state (for example « Sealed and intact »).",
          prereq:
            "Modification level to verify a document, Records management level to apply or renew a seal.",
          profiles: ["archiviste", "administrateur"],
        },
      ],
      faq: [
        {
          q: "Does a check modify my documents?",
          a: "No. The check re-reads the file and compares its fingerprint, without modifying it. Only sealing adds a signature, and it asks for confirmation.",
        },
        {
          q: "What should I do with a non-compliant document?",
          a: "Open its record from the list to see the per-file detail. The screen flags that it is not guaranteed: investigating is up to your organization.",
        },
      ],
      related: [
        "recherche-et-export/fiche-d-un-document",
        "cycle-de-vie-documentaire/regles-de-conservation",
        "gouvernance-et-securite/droits-par-document",
      ],
    },
    {
      slug: "nettoyage-et-gouvernance",
      title: "Cleanup and governance",
      h1: "Cleanup and governance: duplicates, personal data, sensitivity",
      metaTitle: "Assisted cleanup: duplicates and personal data",
      summary:
        "Spot duplicates, personal data and sensitive documents: rules and optional AI propose, a person validates each one, and nothing is deleted automatically.",
      intro:
        "Governance helps keep a holdings clean and protected. It detects duplicates and personal data, and proposes a sensitivity level. These detections are proposals: rules and, if enabled, AI propose, and a person decides on each one. Nothing is deleted or applied automatically. The [confidentiality](/wiki/gouvernance-et-securite/confidentialite) chosen for a document can result from it.",
      enBref:
        "An analysis produces proposals of three kinds. You validate or reject each one. A validated duplicate is logically archived, never deleted.",
      sections: [
        {
          title: "Three kinds of proposal",
          body: [
            [
              "Duplicates: file with an identical fingerprint, or similar title and metadata. The original is the oldest document, the others are proposed as duplicates.",
              "Personal data: e-mail addresses, phone numbers, bank account numbers (IBAN), card numbers, social security numbers, identity documents. Only counts and masked excerpts are kept, never the raw value.",
              "Sensitivity: a confidentiality level is proposed from the detections, keywords and, if AI is active, its opinion. The application never proposes lowering a level.",
            ],
            "People's names are only detected by a model installed on site. If AI is disabled, only rule-based detections are active, and the screen says so.",
          ],
        },
        {
          title: "What happens when you validate",
          body: [
            [
              "Duplicate: the duplicate is logically archived, with a link to the original. It is not a deletion and the operation is reversible.",
              "Sensitivity: the proposed confidentiality level is applied to the document. Lowering requires an explicit confirmation and stronger rights.",
              "Personal data: acknowledgment, with no effect on the document.",
              "Rejection: the document is not modified.",
            ],
          ],
        },
      ],
      modules: ["docu-ged", "docu-archives"],
      profiles: ["administrateur", "archiviste"],
      menu: "Docu-Archives › Control › Governance",
      status: "deploiement",
      actions: [
        {
          title: "Run an analysis",
          goal: "Generate proposals for one or more documents, or for the whole holdings.",
          input:
            "Documents chosen by title or number, or the Analyze the whole holdings option, with confirmation.",
          output:
            "The analysis runs in the background: proposals then appear in the list.",
        },
        {
          title: "Filter the proposals",
          goal: "Focus on a kind, a status or a confidence level.",
          input: "The kind, the status and the minimum confidence, or a click on a summary card.",
          output: "The list narrowed to matching proposals.",
        },
        {
          title: "Examine a duplicate",
          goal: "Compare a document with its original before deciding.",
          output:
            "A group of duplicates with the original and its copies, and the reason for the match (identical fingerprint, similar title and metadata, semantic similarity).",
        },
        {
          title: "Archive a duplicate",
          goal: "Set a duplicate aside without deleting it.",
          input: "The Archive the duplicate button, then confirmation.",
          output:
            "The duplicate is logically archived: the document is not deleted.",
        },
        {
          title: "Apply a proposed sensitivity level",
          goal: "Classify a document more precisely according to what it contains.",
          input: "The Apply the level button, with an extra confirmation for a lowering.",
          output: "The proposed confidentiality level is set on the document.",
        },
        {
          title: "Acknowledge personal data",
          goal: "Record that a detection has been reviewed.",
          input: "The Acknowledge button.",
          output: "The acknowledgment is recorded, with no effect on the document.",
        },
        {
          title: "Reject a proposal",
          goal: "Dismiss a detection without modifying the document.",
          input: "The Reject button, then confirmation.",
          output: "The proposal moves to rejected; the document is not modified.",
        },
      ],
      faq: [
        {
          q: "Does the AI delete documents?",
          a: "No. AI and rules propose, a person validates. Even a validated duplicate is only logically archived: nothing is deleted automatically.",
        },
        {
          q: "Do I need AI to detect duplicates?",
          a: "No. Exact duplicates and similar titles are found by rules. AI only adds the comparison of meaning.",
        },
        {
          q: "Is the personal data detected stored?",
          a: "Not in clear. Only counts and masked contexts are kept.",
        },
      ],
      related: [
        "gouvernance-et-securite/confidentialite",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
    {
      slug: "permissions-de-suivi-courrier",
      title: "Mail follow-up permissions",
      h1: "Mail follow-up permissions: all mail or my routings",
      metaTitle: "Mail follow-up permissions: access scope",
      summary:
        "Two follow-up permissions open the same screen with a different scope: all mail, or only the mail where the agent is assigned, decided on the server.",
      intro:
        "Mail follow-up answers two needs. The mail registry or management must steer the whole flow; an agent must only see the mail routed to them. DocuPro does not multiply screens: two follow-up permissions, granted to roles, open the same screen with a different data scope. This scope also drives the [mail dashboard](/wiki/tableaux-de-bord/tableau-de-bord-courriers).",
      enBref:
        "Two alternative permissions are ticked in role management: follow-up of all mail, or of your routings only. With neither, follow-up stays empty. The scope is calculated by the server and cannot be changed on screen.",
      sections: [
        {
          title: "The two permissions",
          body: [
            [
              "Permanent mail follow-up (all mail): follow-up covers all mail.",
              "DC mail follow-up (my routings only): follow-up covers only the mail where the person holds a routing.",
              "Neither: the follow-up screen is inaccessible and the counters stay at zero.",
            ],
            "The two permissions are alternatives, not cumulative. If a role has both, follow-up of all mail prevails. A deactivated role gives no scope. Administrators and system roles have the full scope.",
          ],
        },
      ],
      modules: ["docu-courriers", "socle"],
      profiles: ["administrateur"],
      menu: "Settings › Administration › Roles",
      status: "disponible",
      actions: [
        {
          title: "Grant follow-up of all mail",
          goal: "Let a role steer the whole mail flow.",
          input: "The « Permanent mail follow-up (all mail) » box in the role's page.",
          output:
            "People with this role see all open mail in follow-up and on the dashboard.",
          prereq: "The role exists and is active.",
        },
        {
          title: "Grant follow-up limited to my routings",
          goal: "Limit an agent to the mail routed to them.",
          input: "The « DC mail follow-up (my routings only) » box in the role's page.",
          output:
            "People with this role only see the mail where they hold a routing.",
        },
        {
          title: "Check a person's scope",
          goal: "Know what a person will see in follow-up.",
          output:
            "In the mail dashboard, the scope is displayed: all mail, or the mail where you are assigned. Without a permission, a message says no scope is granted.",
          profiles: ["utilisateur", "destinataire", "administrateur"],
        },
        {
          title: "Understand an empty follow-up",
          goal: "Diagnose why follow-up or the dashboard shows nothing.",
          output:
            "Most often, no follow-up permission is granted to the role, or the role is deactivated. Granting it again restores the screen.",
        },
      ],
      faq: [
        {
          q: "Can I tick both permissions?",
          a: "Yes, but they do not add up: follow-up of all mail prevails. Tick only one according to the role's need.",
        },
        {
          q: "Why not filter on screen instead of using a permission?",
          a: "The scope is decided on the server side from the role, not by a filter that could be changed on screen. An agent therefore cannot widen their own view.",
        },
      ],
      related: [
        "tableaux-de-bord/tableau-de-bord-courriers",
        "imputation-et-parapheur/suivi-et-validation",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
  ],
};
