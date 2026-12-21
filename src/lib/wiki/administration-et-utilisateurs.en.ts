import type { WikiDomain } from "./types";

export const domain: WikiDomain = {
  slug: "administration-et-utilisateurs",
  title: "Administration and users",
  metaTitle: "Records system administration: user accounts and roles",
  summary:
    "Manage accounts, roles and invitations, the org chart, mail reference lists, e-mail identity and the multi-organization platform of DocuPro in one place.",
  intro:
    "This domain covers the screens that prepare DocuPro before first use: who can sign in, what each role sees in the menu, how services and correspondents are described, and how the organization appears in e-mails. It also describes the operator console, which opens and suspends customer organizations. Most screens are reserved for the organization administrator. The mail reference lists then feed the [mail registry](/wiki/courriers-bureau-d-ordre/enregistrer-un-courrier-arrive).",
  features: [
    {
      slug: "utilisateurs-et-roles",
      title: "Users and roles",
      h1: "Manage users, roles and invitations",
      metaTitle: "Users and roles: accounts, menus and invitations",
      summary:
        "Create accounts, invite colleagues by e-mail and define, for each role, the menus it can open in DocuPro. The role decides what each person sees on screen.",
      intro:
        "The Users screen lists the organization's accounts and pending invitations. The Roles screen defines, for each role, the menus it can access: the role determines what the person sees in the sidebar. Both screens are reserved for people whose role allows it, in practice the administrator.",
      enBref:
        "An account carries a role, and a role opens a list of menus. You can create an account directly or invite a person by e-mail. A system role is complete and cannot be edited.",
      sections: [
        {
          title: "Accounts, roles and menus",
          body: [
            "The account identifies the person: username, first name, last name, contact e-mail address, role and state (active or disabled). The role chooses the menus the account can open; rights on documents are set separately, in [governance and security](/wiki/gouvernance-et-securite/droits-par-type-de-document).",
            [
              "A user with no role only sees the home page.",
              "Deleting a role removes it from the accounts that hold it.",
              "A system role gives full access: it can be neither edited nor deleted.",
            ],
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["administrateur"],
      menu: "Settings › Administration › Users (and Roles)",
      status: "disponible",
      actions: [
        {
          title: "Create an account",
          goal: "Open access directly for a person who has no e-mail address, or when you prefer to set a temporary password yourself.",
          input:
            "Username, first name, last name, contact e-mail address (optional), temporary password, role, and group if your organization uses them.",
          output:
            "An active account. The person must change their password at first sign-in.",
        },
        {
          title: "Invite a person by e-mail",
          goal: "Let the person create their own access, or join the organization if they already have an account there.",
          input:
            "E-mail address, role, and the \"Invite as administrator\" box if needed.",
          output:
            "An invitation link sent by e-mail, valid for a limited time. You can resend or revoke the invitation from the Invitations tab; a revoked invitation stops working immediately.",
          prereq:
            "E-mail sending must be configured for your installation. Remember to assign a group to the person afterwards if your organization uses groups.",
        },
        {
          title: "Edit, disable or delete an account",
          goal: "Change an access: switch the role, suspend an account without losing it, or delete it for good.",
          output:
            "A disabled account can no longer sign in and can be re-enabled. Deletion is permanent and asks for confirmation by name.",
        },
        {
          title: "Reset an account's password",
          goal: "Help a person who can no longer access their account, without knowing their password.",
          output:
            "Either a reset link sent to the account's address, or a temporary password that you set, to be changed at the next sign-in.",
        },
        {
          title: "Close an account's sessions",
          goal: "Sign a person out of all their devices, for example after losing a workstation.",
          output: "The person will have to sign in again everywhere.",
        },
        {
          title: "Create a role and choose its menus",
          goal: "Define what a function can see: records manager, mail registry clerk, reader…",
          input:
            "Role name, then checkboxes for the accessible menus, grouped by section.",
          output:
            "A role ready to be assigned. A warning appears if you leave the screen with unsaved changes.",
        },
      ],
      faq: [
        {
          q: "What is the difference between creating an account and inviting a person?",
          a: "Direct creation sets a free-form username and a temporary password. An invitation sends a link by e-mail: the person creates their own access. For someone who has an e-mail address, the screen recommends the invitation.",
        },
        {
          q: "A colleague sees almost nothing: why?",
          a: "Their role does not open the expected menus, or no role is assigned to them. Check the account's role, then the menus ticked for that role.",
        },
        {
          q: "Can I limit what a role does on documents?",
          a: "Menus control access to screens. Rights on document types and confidentiality levels are defined in the Document security section.",
        },
      ],
      related: [
        "administration-et-utilisateurs/connexion-et-profil",
        "gouvernance-et-securite/droits-par-type-de-document",
        "gouvernance-et-securite/confidentialite",
      ],
    },
    {
      slug: "connexion-et-profil",
      title: "Sign-in and profile",
      h1: "Sign in to DocuPro and manage your profile",
      metaTitle: "Sign-in, password and user profile",
      summary:
        "Sign in, accept an invitation, reset your password, confirm your e-mail address, and review your profile, your role and your access rights in DocuPro.",
      intro:
        "Each person signs in with a username and password. Links received by e-mail (invitation, reset, address confirmation) open dedicated pages, with no prior sign-in. Once signed in, the My profile screen shows the person's identity, role, accessible menus and confidentiality clearance.",
      enBref:
        "You sign in with a username and password; links received by e-mail are used to join the organization, reset a password or confirm an address. The profile summarizes your rights and lets you change your password. The interface is available in French, English, Spanish and Arabic.",
      sections: [
        {
          title: "Links received by e-mail",
          body: [
            "Three situations open a page without sign-in: an invitation to join an organization, a password reset started by your administrator, and the confirmation of your e-mail address. An expired or already used link shows a clear message; you then need to ask for a new one.",
            "Accounts are created and invitations sent from the [Users and roles](/wiki/administration-et-utilisateurs/utilisateurs-et-roles) screen. The sign-in page has no \"forgot password\" link: resetting goes through the administrator.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["utilisateur"],
      menu: "User menu › My profile",
      status: "disponible",
      actions: [
        {
          title: "Sign in",
          goal: "Open your DocuPro session.",
          input: "Username and password.",
          output:
            "Access to the menus of your role. If your account belongs to several organizations, a screen asks which one to open.",
        },
        {
          title: "Accept an invitation",
          goal: "Join the organization that invited you.",
          input:
            "For a new user: first name, last name, password and its confirmation. If an account already exists for the invited address, you sign in with that account.",
          output: "A ready-to-use account attached to the organization.",
          prereq: "A valid invitation link received by e-mail.",
        },
        {
          title: "Set a new password",
          goal: "Regain control of your account after a reset.",
          input: "The new password, entered twice.",
          output: "A changed password and a return to the sign-in page.",
          prereq: "The reset link sent to your account's address.",
        },
        {
          title: "Confirm your e-mail address",
          goal: "Prove that the contact address is yours, so you receive notifications by e-mail.",
          input:
            "From the profile, your address and current password; then a click on the link you receive.",
          output: "A confirmed address.",
          prereq:
            "Useful when your username is not itself an e-mail address.",
        },
        {
          title: "Review your profile and access",
          goal: "See who you are for DocuPro: identity, organization, role, organizational attachment, number of accessible menus and confidentiality clearance level.",
          output:
            "A read-only view of your rights, useful to tell the administrator what is missing.",
        },
        {
          title: "Change your password",
          goal: "Renew your password, or replace it when the application requires it.",
          input: "The current password, the new one and its confirmation.",
          output:
            "A changed password. A banner reminds you as long as a change is required.",
        },
        {
          title: "Choose the interface language",
          goal: "Display DocuPro in your working language.",
          output:
            "French, English, Spanish or Arabic, from the language selector in the top bar or on the sign-in page. The interface uses a light theme: a dark theme is not offered.",
        },
      ],
      faq: [
        {
          q: "I forgot my password, what should I do?",
          a: "Ask your administrator to send you a reset link from the Users screen, or to set a temporary password.",
        },
        {
          q: "Why does my invitation link no longer work?",
          a: "The link is valid for a limited time and stops working if it has been revoked. Ask your administrator for a new invitation.",
        },
        {
          q: "Can I change my name from the profile?",
          a: "It depends on the nature of your account. When the identity depends on the e-mail address, the screen tells you to contact your administrator.",
        },
      ],
      related: [
        "administration-et-utilisateurs/utilisateurs-et-roles",
        "gouvernance-et-securite/confidentialite",
      ],
    },
    {
      slug: "organigramme-et-entites-externes",
      title: "Org chart and external entities",
      h1: "Org chart of services and external correspondents",
      metaTitle: "Org chart and external correspondents for mail",
      summary:
        "Describe services and departments, attach your roles to them, then maintain the list of external correspondents and their types for mail handling.",
      intro:
        "To route a piece of mail, DocuPro needs to know your organization and your correspondents. The org chart is a tree of services or departments. Roles are attached to it, so the service of a letter is derived from the role of its recipient. External entities are the senders and recipients outside the organization (ministry, company, individual…), sorted by type.",
      enBref:
        "A tree of services, a link from each role to a node, and a directory of external correspondents sorted by type. These reference lists are used to register and assign mail.",
      sections: [
        {
          title: "How the pieces fit together",
          body: [
            [
              "The org chart is a tree: each node is a service or department, with an optional parent.",
              "Attachment links a role to a node. When a letter is registered, its service is derived from the recipient's role.",
              "A role with no attachment leaves the letter without a service: the screen flags it with \"Not attached\".",
              "External entity types are categories; each correspondent carries one.",
            ],
            "These reference lists are used to [register incoming mail](/wiki/courriers-bureau-d-ordre/enregistrer-un-courrier-arrive) and to [assign it](/wiki/imputation-et-parapheur/imputer-un-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers", "socle"],
      profiles: ["administrateur"],
      menu: "Settings › Mail settings › Org charts",
      status: "disponible",
      actions: [
        {
          title: "Create an org chart node",
          goal: "Add a service or department to the tree.",
          input: "Node name and parent (leave empty for a root).",
          output: "A node placed in the tree, which you can later move under another parent.",
        },
        {
          title: "Deactivate a node",
          goal: "Remove a service that no longer exists.",
          output:
            "The node and its whole subtree are deactivated; existing mail keeps its attachment.",
        },
        {
          title: "Attach a role to a node",
          goal: "Say which service the people holding this role belong to.",
          input: "For each role, the org chart node to assign.",
          output:
            "The service of a letter is then derived from the role of its recipient.",
        },
        {
          title: "Define external entity types",
          goal: "Sort your correspondents: ministry, company, individual…",
          input: "The type label. You can also create one on the fly from the Type field of an external entity.",
          output: "A type offered in the correspondents' choice list.",
        },
        {
          title: "Create an external entity",
          goal: "Add a correspondent to the directory so you can find them when registering mail.",
          input: "Name, type, e-mail address and phone number (the last two are optional).",
          output: "A correspondent you can filter by name in the list.",
        },
        {
          title: "Deactivate an external entity",
          goal: "Remove from the list a correspondent that is no longer used.",
          output:
            "It is no longer offered for new mail; existing mail keeps it.",
        },
      ],
      faq: [
        {
          q: "Why does a letter have no service?",
          a: "The recipient's role is probably not attached to any org chart node. Attach it from the Roles ↔ org chart screen.",
        },
        {
          q: "Can I add custom fields to a correspondent?",
          a: "The external entities screen offers name, type, e-mail and phone fields. For more specific needs, ask for a demonstration.",
        },
      ],
      related: [
        "administration-et-utilisateurs/parametrage-des-courriers",
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "imputation-et-parapheur/imputer-un-courrier",
      ],
    },
    {
      slug: "parametrage-des-courriers",
      title: "Mail settings",
      h1: "Configure mail: natures, subjects, outgoing types",
      metaTitle: "Mail settings: natures, subjects and outgoing types",
      summary:
        "Configure the mail registry lists: natures, standard subjects with their follow-up periods, outgoing mail types and mail confidentiality levels.",
      intro:
        "The mail registry's choice lists are configured in the Mail settings section. Outgoing mail types appear in the menu. Mail natures, standard subjects and mail confidentiality levels also exist, but their screens are not in the sidebar menu: they open through their direct address.",
      enBref:
        "Each list is managed the same way: add a label, edit it, deactivate it. Standard subjects also carry an external and an internal follow-up period in days. Deactivating an item does not touch mail already registered.",
      sections: [
        {
          title: "The mail lists",
          body: [
            [
              "Outgoing mail types: types offered when drafting an outgoing letter; they drive numbering by type.",
              "Mail natures: for example official. Screen hidden from the menu.",
              "Mail subjects: standard subjects, with an external and an internal follow-up period, in days. Screen hidden from the menu.",
              "Mail confidentiality levels: levels offered on a letter. Screen hidden from the menu.",
            ],
            "Assignment types are described with [assigning a letter](/wiki/imputation-et-parapheur/imputer-un-courrier).",
          ],
        },
      ],
      modules: ["docu-courriers"],
      profiles: ["administrateur"],
      menu: "Settings › Mail settings › Outgoing mail types",
      status: "disponible",
      actions: [
        {
          title: "Add an outgoing mail type",
          goal: "Offer a new type of outgoing letter, for example an internal memo.",
          input: "The type label.",
          output:
            "A type available in [outgoing mail](/wiki/courriers-bureau-d-ordre/courrier-de-depart-et-decharge).",
        },
        {
          title: "Manage mail natures",
          goal: "Distinguish families of mail, for example \"Official\".",
          input: "The nature label.",
          output: "A list of natures to pick from at registration.",
          prereq: "The screen is hidden from the menu: it opens through its direct address, according to your rights.",
        },
        {
          title: "Define standard subjects and their follow-up periods",
          goal: "Standardize mail subjects and set, for each, an external and an internal follow-up period.",
          input: "Label, external follow-up period in days, internal follow-up period in days.",
          output: "Subjects to pick from at registration, with their follow-up periods.",
          prereq: "The screen is hidden from the menu: it opens through its direct address.",
        },
        {
          title: "Manage mail confidentiality levels",
          goal: "Offer confidentiality levels to put on a letter, for example \"Confidential\".",
          input: "The level label.",
          output: "A list of levels available on mail.",
          prereq: "The screen is hidden from the menu: it opens through its direct address.",
        },
        {
          title: "Deactivate a list item",
          goal: "Remove a value that is no longer useful without breaking history.",
          output:
            "The item is no longer offered; existing mail keeps it.",
        },
      ],
      faq: [
        {
          q: "Where are the screens for natures, subjects and confidentiality levels?",
          a: "They exist but are not in the sidebar menu. They open through their direct address, subject to your role's rights.",
        },
        {
          q: "What are the follow-up periods of a subject for?",
          a: "Each standard subject can carry an external and an internal follow-up period, expressed in days. They feed the follow-up of mail deadlines.",
        },
      ],
      related: [
        "administration-et-utilisateurs/organigramme-et-entites-externes",
        "courriers-bureau-d-ordre/enregistrer-un-courrier-arrive",
        "imputation-et-parapheur/rappels-et-echeances",
      ],
    },
    {
      slug: "identite-et-e-mails",
      title: "Identity and e-mails",
      h1: "Organization identity and notification e-mails",
      metaTitle: "Organization identity and notification e-mails",
      summary:
        "Enter your organization's name, contact details and logo: they appear in all the notification e-mails that DocuPro sends on your behalf to your users.",
      intro:
        "Two screens control how your organization appears. E-mail settings defines the identity shown in notification e-mails (name, contact, website, logo) with a preview of the result. Organization, reserved for the administrator, holds the organization profile: name, legal name, contact details.",
      enBref:
        "A name, a contact and a logo are enough for notifications to carry your identity. A preview shows the e-mail before you save. If sending is not configured on your installation, only in-app notifications are issued.",
      sections: [
        {
          title: "What is set where",
          body: [
            [
              "E-mail settings: Identity, Contact details and Logo cards, with a preview of a sample notification.",
              "Organization: name, legal name, contact e-mail address, phone, postal address and country. The short identifier is fixed at creation and does not change.",
            ],
            "The e-mails concerned are those of [notifications](/wiki/tableaux-de-bord/notifications): assigned mail, deadlines, access decisions.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["administrateur"],
      menu: "Settings › Administration › Email settings (and Organization)",
      status: "disponible",
      actions: [
        {
          title: "Enter the e-mail identity",
          goal: "Choose the organization name that signs your notifications.",
          input: "The organization name.",
          output: "A name shown in the e-mail header.",
        },
        {
          title: "Enter the contact details",
          goal: "Give recipients an address and a website to reach you.",
          input: "Contact e-mail and website (full address).",
          output: "Contact details shown in the e-mails.",
        },
        {
          title: "Upload or remove the logo",
          goal: "Show your logo in the e-mails.",
          input: "An image file to upload. Removal asks for confirmation.",
          output:
            "The logo appears in the preview. Without a logo, e-mails go out without one until another is uploaded.",
        },
        {
          title: "Preview the e-mail",
          goal: "See the result before saving.",
          output:
            "A preview of a sample notification with your identity. An indicator flags unsaved changes.",
        },
        {
          title: "Update the organization profile",
          goal: "Keep the organization's official information up to date.",
          input:
            "Name, legal name, contact e-mail, phone, postal address, country.",
          output:
            "A saved profile. Language and time zone cannot be changed from this screen.",
          prereq: "Reserved for organization administrators.",
        },
      ],
      faq: [
        {
          q: "Why are no e-mails received?",
          a: "E-mail sending depends on how your installation is configured. Without it, only notifications displayed in the application are issued.",
        },
        {
          q: "Can the organization's short identifier be changed?",
          a: "No. It is fixed when the organization is created, and the screen says so.",
        },
      ],
      related: [
        "tableaux-de-bord/notifications",
        "administration-et-utilisateurs/utilisateurs-et-roles",
      ],
    },
    {
      slug: "administration-de-la-plateforme",
      title: "Platform administration",
      h1: "Operator console: manage customer organizations",
      metaTitle: "Multi-organization platform: operator console",
      summary:
        "The operator console opens and suspends customer organizations, and also manages operators, connector roots, the audit log and the AI settings of each one.",
      intro:
        "A single DocuPro installation can host several customer organizations, each in its own separate space. The operator console is the screen of the person who runs the platform: it opens organizations, suspends or reactivates them, and follows the log. It is not meant for an organization's own staff. This function is being rolled out.",
      enBref:
        "Reserved for operators, the console lists the organizations (called tenants on screen), opens them, suspends them and records every operation in the log. It opens from the sign-in page or from the user menu of an operator account.",
      sections: [
        {
          title: "The console screens",
          body: [
            [
              "Tenants: list of organizations with state, active users and last activity; opening a new organization; detail sheet.",
              "Operators: accounts allowed to use the console, to create, disable or re-enable.",
              "Connector roots: the allowed scope for an organization's connectors.",
              "Log: history of platform operations, filterable.",
            ],
            "Allowed roots frame the [connectors](/wiki/connecteurs-workflows-et-ia/connecteurs); the AI settings opened here complement the [AI settings](/wiki/connecteurs-workflows-et-ia/parametrage-de-l-ia) made by each organization.",
          ],
        },
      ],
      modules: ["socle"],
      profiles: ["operateur-plateforme"],
      menu: "Operator console",
      status: "deploiement",
      actions: [
        {
          title: "Open a customer organization",
          goal: "Create the space of a new organization, with its first administrator.",
          input:
            "Name, short identifier (cannot be changed afterwards), optional contact details, language, time zone, then the first administrator.",
          output:
            "An organization ready to use, with its first administrator.",
        },
        {
          title: "Suspend or reactivate an organization",
          goal: "Cut or restore the access of all of an organization's users.",
          input: "A reason and an explicit confirmation.",
          output:
            "Access is cut or restored. Each suspension is kept in the sheet's history.",
        },
        {
          title: "Manage an organization's administrators",
          goal: "Add or remove an organization's administrators.",
          output:
            "Operations on administrator accounts are recorded in the log.",
        },
        {
          title: "Manage operators",
          goal: "Decide who can use the console.",
          input: "The operator's identity details.",
          output:
            "An operator is created and can be disabled later.",
        },
        {
          title: "Frame connector roots",
          goal: "Define what an organization's connectors can reach.",
          input: "The organization concerned and the allowed resource.",
          output: "An allowed root. Deletion is recorded in the log.",
        },
        {
          title: "Review the log",
          goal: "Find who did what on the platform.",
          input: "Optional filters: organization, actor account, action code.",
          output: "A paginated list with date, actor, action, organization concerned, reason and details.",
        },
        {
          title: "Set up AI for an organization",
          goal: "Enter the provider, model and endpoint used for the organization.",
          output:
            "Saved settings. The AI mode and data masking remain set by the organization itself.",
        },
      ],
      faq: [
        {
          q: "Can the operator see organizations' documents?",
          a: "The console manages organizations, their administrator accounts and their settings. It is not designed to browse an organization's documents or mail, which remain separate.",
        },
        {
          q: "What happens when an organization is suspended?",
          a: "The organization's users lose access until it is reactivated. Data is not deleted.",
        },
      ],
      related: [
        "administration-et-utilisateurs/utilisateurs-et-roles",
        "connecteurs-workflows-et-ia/connecteurs",
        "connecteurs-workflows-et-ia/parametrage-de-l-ia",
      ],
    },
  ],
};
