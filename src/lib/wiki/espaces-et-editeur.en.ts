import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "espaces-et-editeur",
  title: "Workspaces and collaborative editor",
  metaTitle: "Workspaces and collaborative document editor",
  summary:
    "Group documents in shared workspaces, write together in real time, track versions, and validate yourself every draft proposed by the AI assistant.",
  intro:
    "Docu-GED adds a place to work alongside archiving: a workspace groups documents, members and, if needed, a publication. Inside a workspace, people write together in the collaborative editor, with comments, mentions and DOCX exchange. Every save leaves a version that can be restored, and the writing assistant offers a draft that only you decide to insert. These functions are being rolled out: their availability for your organization is confirmed in a demonstration.",
  features: [
    {
      slug: "espaces-de-travail",
      title: "Workspaces",
      h1: "Shared workspaces for your documents",
      metaTitle: "Workspaces: share and publish documents",
      summary:
        "Create a private, shared or collaboration workspace, manage its members and rights, attach documents and publish it to signed-in users who have access.",
      intro:
        "A workspace groups documents so they can be shared or worked on together. Its owner chooses its kind, adds users or roles with read, contribute or manage rights, then can publish it. Belonging to a workspace never grants access to a document on its own: [document rights](/wiki/gouvernance-et-securite/droits-par-document) still apply.",
      enBref:
        "Three kinds at creation: private, shared, collaboration. Members get read, contribute or manage rights. Publishing a workspace makes it readable by signed-in users who have the Spaces menu; there is no public link without sign-in.",
      sections: [
        {
          title: "Workspace kinds and rights",
          body: [
            [
              "Private: reserved for its owner.",
              "Shared: the owner picks members, users or roles.",
              "Collaboration: a common working space, where contributing members attach and detach documents.",
              "Publication: the state of a shared workspace once published; a private workspace must be shared first.",
            ],
            [
              "Read: see the workspace and its accessible documents.",
              "Contribute: attach and detach documents, create documents in the workspace.",
              "Manage: edit the workspace, manage members, publish and unpublish. Only the owner deletes the workspace.",
            ],
            "The administrator has no override: they can read other people's shared workspaces without managing them, and do not see private workspaces.",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur"],
      menu: "Docu-Archives › Browse › Spaces",
      status: "deploiement",
      actions: [
        {
          title: "Create a workspace",
          goal: "Open a place to group documents.",
          input: "Label, description, kind (private, shared or collaboration).",
          output:
            "A workspace you own, shown in the list, which can be filtered by kind, with your right and its publication state.",
        },
        {
          title: "Add members",
          goal: "Give access to people or to everyone holding a role.",
          input:
            "A user or a role, and its right: read, contribute or manage.",
          output:
            "A listed member, whose right you can change or whose access you can remove. A member can also leave the workspace.",
        },
        {
          title: "Attach a document",
          goal: "Make an existing document appear in the workspace.",
          input: "A search by document label.",
          output:
            "The document is listed in the workspace. You need to be able to contribute to the workspace and have access to the document; detaching does not delete the document.",
        },
        {
          title: "Publish a workspace",
          goal: "Make a workspace readable by authorized signed-in users.",
          input: "An optional address; if left empty, it is generated from the label.",
          output:
            "A workspace marked \"Published\". Readers see the documents they are allowed to open, and documents carrying a confidentiality level are not shown in public reading.",
          prereq:
            "Manage rights on the workspace. A private workspace cannot be published: share it first.",
        },
        {
          title: "Read a published workspace",
          goal: "Browse a colleague's or a department's publication.",
          output:
            "The published workspace page, reachable after sign-in and if your role opens the Spaces menu. An unknown or unpublished address shows that the workspace no longer exists.",
          prereq: "Being signed in.",
        },
        {
          title: "Unpublish or delete a workspace",
          goal: "Withdraw the publication, or close the workspace.",
          output:
            "Once unpublished, the workspace stays in place but its address stops working. Deleting asks for confirmation; attached documents are not deleted.",
        },
      ],
      faq: [
        {
          q: "Can a publication link be read without signing in?",
          a: "No. Reading a published workspace requires being signed in and having the Spaces menu. The application does not offer an anonymous public link.",
        },
        {
          q: "Does being a member of a workspace give access to all its documents?",
          a: "No. Each document stays subject to its own rights and confidentiality. Attaching a document even requires having access to it.",
        },
        {
          q: "Who can delete a workspace?",
          a: "Only its owner. Attached documents are not deleted with the workspace.",
        },
      ],
      related: [
        "espaces-et-editeur/editeur-collaboratif",
        "gouvernance-et-securite/droits-par-document",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
    {
      slug: "editeur-collaboratif",
      title: "Collaborative editor",
      h1: "Real-time collaborative document editor",
      metaTitle: "Collaborative editor: write together, live",
      summary:
        "Write a document together with colleagues in real time, add comments, mention people and exchange files in DOCX format from a shared workspace.",
      intro:
        "The collaborative editor creates and edits text documents in a [workspace](/wiki/espaces-et-editeur/espaces-de-travail). Several people write at the same time, see who else is present and leave comments anchored in the text. Document rights apply: without edit rights, the editor opens read-only.",
      enBref:
        "One text document, several live authors, comments to resolve, mentions that notify, DOCX import and export. Connection and save status stay visible. This function is being rolled out.",
      sections: [
        {
          title: "Good to know before writing",
          body: [
            [
              "A document is created from a workspace (\"New document\" button): blank, from a template or by DOCX import.",
              "A mention notifies the person but gives them no access to the document.",
              "Comments are resolved and reopened; the application does not offer to delete them.",
              "Images are not carried over by DOCX import or export.",
            ],
            "Each save forms a [version](/wiki/espaces-et-editeur/versions-et-restauration) that can be restored.",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur"],
      menu: "Docu-Archives › Browse › Spaces › New document",
      status: "deploiement",
      actions: [
        {
          title: "Create a text document",
          goal: "Start a document in a workspace.",
          input:
            "The workspace, a title (optional: the file name is used), a template or a DOCX file to import.",
          output: "A document created in the chosen workspace, then opened in the editor.",
          prereq: "Contribute rights on the workspace.",
        },
        {
          title: "Write together in real time",
          goal: "Write together without sending files back and forth.",
          output:
            "Everyone's changes appear immediately, along with the presence of participants. An indicator shows the status: connected, reconnecting, offline, saved. In read-only mode, the toolbar is disabled.",
        },
        {
          title: "Comment and resolve",
          goal: "Discuss a passage without changing the text.",
          input:
            "Select a passage, type your comment, reply to others.",
          output:
            "Filterable discussion threads; you resolve or reopen a comment, and a click takes you back to the commented passage.",
        },
        {
          title: "Mention a colleague",
          goal: "Draw a person's attention to a document or a comment.",
          input: "Type @ then pick from the list of people who already have access to the document.",
          output:
            "The person is notified. A mention grants no right on the document.",
        },
        {
          title: "Export to DOCX",
          goal: "Get a copy of the document for a word processor.",
          output:
            "A DOCX file named after the document, with its comments gathered in an appendix.",
        },
        {
          title: "Import a DOCX",
          goal: "Bring in a text already written, or replace a document's content.",
          input: "A DOCX file of limited size.",
          output:
            "In an existing document, a confirmation precedes the replacement, which affects everyone connected; a version is kept before and after the import.",
          prereq: "Edit rights on the document.",
        },
      ],
      faq: [
        {
          q: "What happens if the connection drops?",
          a: "The editor shows automatic reconnection and warns when changes may not have been saved. Reload or reconnect if the connection is interrupted.",
        },
        {
          q: "Why is my document read-only?",
          a: "You do not have the right to edit it. The \"Read-only\" label appears in the editor.",
        },
        {
          q: "Do comments come along in the export?",
          a: "Yes, they are added as an appendix to the exported DOCX file.",
        },
      ],
      related: [
        "espaces-et-editeur/espaces-de-travail",
        "espaces-et-editeur/versions-et-restauration",
        "espaces-et-editeur/redaction-assistee",
      ],
    },
    {
      slug: "versions-et-restauration",
      title: "Versions and restore",
      h1: "Document versions: history and restore",
      metaTitle: "Document versions: history and restore",
      summary:
        "Review a document's version history, upload a new version, restore an earlier version without losing anything, and find the fingerprint of each version.",
      intro:
        "Each document keeps a trace of its versions: creation, changes, restorations. For a PDF document, you upload a new version. For an editor text, versions are created at each manual save and automatically. Restoring a version erases nothing: a new version is created from the old one.",
      enBref:
        "One history per document, with author, change summary and kind of version. Restoring creates a new version and keeps the history. Each version carries a fingerprint that lets you check that two contents are identical.",
      sections: [
        {
          title: "When a version is created",
          body: [
            [
              "When the document is created.",
              "When you upload a new version of a PDF, or save a version from the editor.",
              "Automatically while editing, or when the editor is closed, if the content has changed.",
              "Before and after a DOCX import, and on a restore.",
            ],
            "If the content is identical to the current version, no new version is created. The application offers neither deletion nor comparison of versions, and a frozen or purged document no longer accepts a new version. The [document sheet](/wiki/recherche-et-export/fiche-d-un-document) gives access to the Versions tab.",
          ],
        },
      ],
      modules: ["docu-ged", "docu-archives"],
      profiles: ["utilisateur"],
      menu: "Document sheet › Versions (and the editor's History)",
      status: "deploiement",
      actions: [
        {
          title: "Review the version history",
          goal: "See who changed what, and when.",
          output:
            "The list of versions, newest first: number, current version, validated version, kind (creation, change, sync from source, restore, AI change), author and comment.",
        },
        {
          title: "Upload a new version",
          goal: "Replace a document's file with a corrected version.",
          input: "A PDF file and, optionally, a change summary.",
          output: "A new current version; earlier ones remain viewable.",
          prereq: "A right level that allows editing the document.",
        },
        {
          title: "Save a version from the editor",
          goal: "Freeze the state of a text at a given moment.",
          input: "An optional summary.",
          output:
            "A saved version. If the content has not changed since the current version, the editor tells you and creates none.",
        },
        {
          title: "Restore an earlier version",
          goal: "Go back to a previous state without losing anything.",
          output:
            "A confirmation, then a new version created from the old one, marked \"Restored from version n\". The history is kept.",
          prereq: "Edit rights, and a document that is neither frozen nor purged.",
        },
        {
          title: "Open a version's file",
          goal: "Reread the content of a past version.",
          output: "The file of the chosen version opens on screen.",
        },
        {
          title: "View or copy a version's fingerprint",
          goal: "Check that a content is strictly identical to another.",
          output:
            "A fingerprint specific to each version, shown on hover and copyable in one click.",
        },
      ],
      faq: [
        {
          q: "Does restoring overwrite recent versions?",
          a: "No. Restoring creates a new version from the old one; nothing is rewritten or deleted.",
        },
        {
          q: "Can two versions be compared?",
          a: "The application does not offer comparison between versions: you view or restore each version separately.",
        },
        {
          q: "What is a version's fingerprint for?",
          a: "It characterizes the content: two versions with the same content have the same fingerprint. That is also why an upload identical to the current version is refused.",
        },
      ],
      related: [
        "espaces-et-editeur/editeur-collaboratif",
        "recherche-et-export/fiche-d-un-document",
        "gouvernance-et-securite/integrite-et-scellement",
      ],
    },
    {
      slug: "redaction-assistee",
      title: "Assisted writing",
      h1: "Assisted writing: templates and AI draft",
      metaTitle: "AI-assisted writing: templates and drafts",
      summary:
        "Start from a document template, then let AI propose a draft that you review before inserting it. An optional function, which the administrator can turn off.",
      intro:
        "When creating a document, you can choose a template (official letter, meeting minutes, internal memo…). In the editor, the \"Draft with AI\" panel offers a draft based on your instruction. The draft is always a proposal: it enters the document only if you click Insert. AI stays optional and its administrator can turn it off.",
      enBref:
        "Starter templates, an instruction, a draft shown as a proposal, then Insert, Replace selection, Reject or Regenerate. Without AI, you can still insert a template's skeleton. No promise of result: always review.",
      sections: [
        {
          title: "Available templates",
          body: [
            [
              "Blank document",
              "Official letter",
              "Reply letter",
              "Meeting minutes",
              "Formal record (procès-verbal)",
              "Internal memo",
              "Summary report",
              "Certificate",
            ],
            "A template provides a starting structure. The document then opens in the [collaborative editor](/wiki/espaces-et-editeur/editeur-collaboratif), with the assistant a click away. AI is configured in the [AI settings](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia).",
          ],
        },
      ],
      modules: ["docu-ged"],
      profiles: ["utilisateur"],
      menu: "Docu-Archives › Browse › Spaces › New document (then editor › Draft with AI)",
      status: "deploiement",
      actions: [
        {
          title: "Create a document from a template",
          goal: "Start with a suitable structure rather than a blank page.",
          input: "The workspace, an optional title, a template.",
          output:
            "A pre-structured document, opened in the editor with the writing assistant. A template is unavailable with DOCX import.",
          prereq: "Contribute rights on the workspace.",
        },
        {
          title: "Ask AI for a draft",
          goal: "Get a first draft from an instruction.",
          input:
            "The template, an instruction of at least a few characters, and if you wish the \"Use this document as context\" box.",
          output:
            "A draft shown as a proposal, labelled as not inserted. Documents used as context are those you are allowed to read.",
          prereq: "AI must be enabled for the organization.",
          status: "deploiement",
        },
        {
          title: "Insert or replace with the proposal",
          goal: "Decide yourself what goes into the document.",
          output:
            "Insert places the text at the cursor; Replace selection substitutes the chosen passage. As long as you do not click, the document is not modified.",
          prereq: "Edit rights: in read-only mode, insertion is disabled.",
        },
        {
          title: "Reject or regenerate a proposal",
          goal: "Set aside a draft that does not fit, or ask for another one.",
          output:
            "Reject leaves the document untouched. Regenerate restarts the writing with the same instruction.",
        },
        {
          title: "Insert a template without AI",
          goal: "Use template skeletons even when AI is turned off.",
          output:
            "The panel explains that AI is turned off by the administrator and only offers inserting the template skeleton at the cursor.",
        },
      ],
      faq: [
        {
          q: "Does AI write directly into my document?",
          a: "Never. The draft is a proposal displayed separately, and it is inserted only after your click. Review it like any AI-produced text.",
        },
        {
          q: "Can assisted writing be turned off?",
          a: "Yes. When the administrator turns AI off, the panel says so and only offers the starter templates.",
        },
        {
          q: "Does AI read my other documents?",
          a: "Only those you tick as context and that you are allowed to view.",
        },
      ],
      related: [
        "espaces-et-editeur/editeur-collaboratif",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
        "connecteurs-workflows-et-ia/recherche-ia-et-questions",
      ],
    },
  ],
};
