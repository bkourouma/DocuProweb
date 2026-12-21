import type { Landing } from "./landings";

/**
 * Pages thématiques « courriers et contexte » de DocuPro. Contenu en français uniquement.
 * Règle éditoriale : on décrit ce qui existe dans l'application ; aucun chiffre, prix, client, norme,
 * texte de loi ni date inventés.
 */
export const landingsCourriers: Landing[] = [
  {
    slug: "gestion-courrier-bureau-ordre",
    metaTitle: "Gestion du courrier et bureau d'ordre en ligne | DocuPro",
    metaDescription:
      "Gestion du courrier arrivée et départ : enregistrement numéroté, scan, imputation, suivi et archivage. Découvrez Docu-Courriers, le bureau d'ordre de DocuPro.",
    eyebrow: "Bureau d'ordre",
    h1: "Gestion du courrier et bureau d'ordre",
    intro:
      "Docu-Courriers est le domaine de DocuPro dédié au bureau d'ordre : enregistrement du courrier arrivée et départ, numérisation, circulation jusqu'aux destinataires, suivi et archivage. Tout se fait dans un navigateur, dans la même interface que la [GED et le SAE](/logiciel-ged-sae). Pour aller plus loin sur la circulation interne, consultez la page sur le [parapheur et le circuit de validation](/parapheur-electronique-circuit-validation).",
    sections: [
      {
        title: "Les difficultés d'un bureau d'ordre papier",
        items: [
          { title: "Un registre difficile à tenir", text: "Les numéros se saisissent à la main, les doublons et les trous de numérotation passent inaperçus, et le registre n'existe qu'en un seul exemplaire." },
          { title: "Des courriers qui circulent sans trace", text: "Un pli remis de main en main ne laisse aucune trace datée : qui l'a reçu, qui l'a traité, à quelle date ?" },
          { title: "Des échéances oubliées", text: "Sans suivi partagé, une réponse attendue n'est repérée que lorsque l'expéditeur relance." },
          { title: "Une recherche lente", text: "Retrouver un courrier ancien suppose de connaître la date, le classeur et parfois la personne qui l'a rangé." },
        ],
      },
      {
        title: "Ce que fait Docu-Courriers",
        items: [
          { title: "Enregistrement arrivée et départ", text: "Chaque courrier reçoit un numéro d'enregistrement pré-calculé. Pour le départ, la numérotation se fait par type de courrier. Vous renseignez le correspondant ou l'entité externe, le destinataire principal, les destinataires en copie et une description." },
          { title: "Pièce jointe numérisée", text: "Le scan du courrier est rattaché à l'enregistrement. Le courrier devient consultable par les personnes concernées, sans photocopie." },
          { title: "Extraction IA optionnelle", text: "À partir du scan, l'application peut préremplir certains champs. Les champs préremplis sont signalés, jamais inventés : un champ illisible reste vide, et vous vérifiez avant de valider." },
          { title: "Documents scannés", text: "Une file reçoit les scans envoyés par l'agent de numérisation ou déposés à la main (PDF, JPG, PNG, TIFF). Le bouton « Enregistrer » ouvre le formulaire déjà rattaché au scan." },
          { title: "Organigramme et correspondants", text: "Les services et directions sont décrits dans un organigramme. Les correspondants externes sont classés par type et peuvent porter des propriétés personnalisées." },
        ],
      },
      {
        title: "Du courrier reçu au courrier archivé",
        paragraphs: [
          "Le courrier arrivé est d'abord contrôlé par son destinataire principal. Il est ensuite imputé : des agents reçoivent la charge de le traiter, d'y répondre ou de donner un avis. Chacun retrouve ses courriers dans sa boîte de travail personnelle.",
          "Les courriers en cours sont suivis avec leurs échéances. Une fois traités, ils sont marqués comme tels, puis archivés. Pour un courrier de départ, le scan de la décharge signée est rattaché au courrier, qui passe à l'état « déchargé » puis est archivé.",
        ],
        bullets: [
          "Recherche plein texte dans le fonds des courriers traités et archivés.",
          "Sens du courrier visible : arrivée, départ ou interne.",
          "Historique daté des actions sur chaque courrier.",
        ],
      },
      {
        title: "Sécurité et droits",
        paragraphs: [
          "Les comptes, les rôles et les menus accessibles sont paramétrables : chaque agent ne voit que les écrans que son rôle autorise. Les journaux d'audit conservent la trace des actions. Pour la sécurité des documents eux-mêmes, voir la page sur les [droits d'accès et l'intégrité](/securite-documentaire-droits-acces).",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre courrier arrivée, départ et interne ?", a: "Le sens indique l'origine du courrier : reçu de l'extérieur, envoyé à l'extérieur, ou échangé entre services. Il apparaît dans la recherche du fonds courrier." },
      { q: "Le numéro d'enregistrement est-il saisi à la main ?", a: "Non. Il est pré-calculé à l'ouverture du formulaire. Pour le courrier de départ, la numérotation dépend du type de courrier choisi." },
      { q: "Faut-il un scanner particulier ?", a: "Non. Vous pouvez déposer des fichiers PDF, JPG, PNG ou TIFF à la main. Un agent de numérisation optionnel, installé sur le poste de scan, peut aussi envoyer automatiquement les fichiers d'un dossier surveillé." },
      { q: "L'extraction IA remplit-elle les champs toute seule ?", a: "Elle est optionnelle. Les champs qu'elle préremplit sont signalés, et un champ illisible n'est pas inventé. L'utilisateur contrôle et corrige avant de valider." },
      { q: "Comment retrouver un courrier ancien ?", a: "Par la recherche plein texte du fonds des courriers traités et archivés, qui porte sur l'objet, la description, la référence et le numéro d'enregistrement." },
      { q: "Où voir les conditions commerciales ?", a: "Sur la page des [tarifs](/tarifs). Pour cadrer votre bureau d'ordre avec nous, [contactez-nous](/contact)." },
    ],
    related: ["parapheur-electronique-circuit-validation", "imputation-echeances-courrier", "logiciel-ged-sae"],
  },
  {
    slug: "parapheur-electronique-circuit-validation",
    metaTitle: "Parapheur et circuit de validation du courrier | DocuPro",
    metaDescription:
      "Parapheur électronique et circuit de validation du courrier : contrôle, imputation, traitement, validation et décharge, avec une boîte de travail personnelle.",
    eyebrow: "Circuit de validation",
    h1: "Parapheur et circuit de validation du courrier",
    intro:
      "Dans Docu-Courriers, le parapheur est la boîte de travail personnelle de chaque agent : les courriers qui lui sont confiés pour traitement, réponse ou avis. Autour de lui, un circuit organise le contrôle, l'imputation, la validation et la décharge. Il prolonge le [bureau d'ordre](/gestion-courrier-bureau-ordre) et s'appuie sur l'[imputation](/imputation-echeances-courrier).",
    sections: [
      {
        title: "Ce que recouvre le circuit de validation",
        paragraphs: [
          "Un courrier ne s'arrête pas à son enregistrement. Il doit être lu par le bon destinataire, confié à la bonne personne, traité, puis clos. Le circuit de DocuPro matérialise chacune de ces étapes dans une file de travail dédiée.",
        ],
        items: [
          { title: "Contrôle", text: "Le destinataire principal retrouve les courriers qui lui sont adressés et qui attendent sa validation. Il ouvre la fiche, consulte l'aperçu du courrier et agit." },
          { title: "Imputation", text: "Le courrier est confié à un ou plusieurs agents, avec un rôle et un type d'imputation : validation, pour suivi, en copie, ou un type que vous avez paramétré." },
          { title: "Traitement dans le parapheur", text: "Chaque agent retrouve dans sa boîte de travail personnelle les courriers qui lui sont confiés pour traitement, réponse ou avis." },
          { title: "Validation", text: "Les courriers validés au contrôle et pas encore traités sont listés. Une sélection multiple permet de les marquer comme traités ; ils sortent alors des files actives." },
          { title: "Décharge", text: "Pour un courrier de départ, le scan de la décharge signée est rattaché au courrier. Celui-ci passe à l'état « déchargé » puis est archivé." },
        ],
      },
      {
        title: "Une fiche pour tout voir",
        paragraphs: [
          "La fiche du courrier réunit trois onglets : le courrier lui-même avec les actions du circuit, les imputations avec leur historique daté, et les fichiers attachés. Un bandeau signale l'échéance. Les statuts suivent le cheminement du courrier : rédaction, rédigé, déchargé, traité.",
        ],
        bullets: [
          "Ajout d'une imputation : rôle, acteur et type d'imputation.",
          "Suppression d'une imputation avec confirmation.",
          "Journal daté des actions : contrôle, validation, décharge, enregistrement de la réponse.",
          "Fiche d'imputation exportable en PDF.",
        ],
      },
      {
        title: "Ce que le parapheur ne fait pas",
        paragraphs: [
          "Il est important d'être précis. Le parapheur de DocuPro organise la circulation et la validation d'un courrier entre agents. Il ne propose pas de signature électronique : la décharge est un scan de la décharge signée, rattaché au courrier de départ.",
        ],
        note: "Si votre organisation attend un mécanisme de signature particulier, parlons-en lors d'un échange de cadrage via la page [contact](/contact).",
      },
      {
        title: "Pourquoi un circuit outillé",
        items: [
          { title: "Chacun sait ce qu'il doit faire", text: "La boîte de travail personnelle remplace le pli déposé sur un bureau et le message oral." },
          { title: "Le chemin du courrier est daté", text: "Chaque étape laisse une trace dans l'historique, utile en cas de question sur le déroulement du traitement." },
          { title: "Les clôtures sont explicites", text: "Un courrier marqué comme traité sort des files actives, ce qui évite les piles de dossiers dont on ne sait plus s'ils sont clos." },
        ],
      },
    ],
    faq: [
      { q: "Le parapheur permet-il de signer électroniquement ?", a: "Non. Il organise la circulation et la validation. La décharge d'un courrier de départ est le scan d'une décharge signée, rattaché au courrier." },
      { q: "Qu'est-ce que la boîte de travail personnelle ?", a: "C'est la liste des courriers confiés à un agent pour traitement, réponse ou avis. Chaque agent retrouve ainsi ses propres courriers." },
      { q: "Qui contrôle un courrier arrivé ?", a: "Son destinataire principal. Les courriers qui lui sont adressés et qui attendent sa validation apparaissent dans sa file de contrôle." },
      { q: "Peut-on marquer plusieurs courriers comme traités à la fois ?", a: "Oui. L'écran de validation permet une sélection multiple, puis le marquage comme traités." },
      { q: "Les actions sont-elles tracées ?", a: "Oui. Chaque courrier conserve un historique daté de ses imputations et des actions réalisées." },
      { q: "Comment organiser le circuit selon nos services ?", a: "Les types d'imputation et l'organigramme sont paramétrables. Voir les [tarifs](/tarifs) ou [contactez-nous](/contact) pour cadrer votre circuit." },
    ],
    related: ["gestion-courrier-bureau-ordre", "imputation-echeances-courrier", "tableau-de-bord-courrier-suivi"],
  },
  {
    slug: "imputation-echeances-courrier",
    metaTitle: "Imputation du courrier et suivi des échéances | DocuPro",
    metaDescription:
      "Imputation du courrier et suivi des échéances : rôles, types d'imputation, historique daté, rappels automatiques par paliers et notifications par e-mail.",
    eyebrow: "Imputation et échéances",
    h1: "Imputation du courrier et suivi des échéances",
    intro:
      "Imputer un courrier, c'est le confier à une personne avec un rôle précis. Dans Docu-Courriers, chaque imputation est tracée et rattachée à une échéance, et des rappels automatiques préviennent avant le retard. Cette page détaille le mécanisme ; la vue d'ensemble se trouve dans la page sur la [gestion du courrier](/gestion-courrier-bureau-ordre).",
    sections: [
      {
        title: "Qu'est-ce qu'une imputation ?",
        paragraphs: [
          "Une imputation associe un courrier, un acteur et un rôle. Elle dit qui doit faire quoi : valider, traiter, donner un avis, suivre, ou simplement être informé.",
        ],
        items: [
          { title: "Rôle et acteur", text: "Vous choisissez le rôle visé et la personne qui l'exerce. L'organigramme du courrier découle du rôle du destinataire." },
          { title: "Types d'imputation", text: "Les types sont paramétrables. Certains types système existent : validation, pour suivi, en copie. Ils ne doivent pas être désactivés." },
          { title: "Option de suivi", text: "Un type peut être marqué comme type de suivi : le traitement se déclenche alors automatiquement à la lecture du courrier." },
          { title: "Historique daté", text: "Chaque ajout, action de traitement ou suppression est consigné avec sa date dans la fiche du courrier." },
        ],
      },
      {
        title: "Des échéances qui ne se perdent pas",
        paragraphs: [
          "Les courriers en cours sont réunis dans l'écran de suivi, avec leurs échéances. Un bandeau d'alerte apparaît sur la fiche d'un courrier proche de l'échéance.",
          "La fiche d'imputation se télécharge en PDF, par exemple pour la joindre à un dossier ou la présenter en réunion de service.",
        ],
        bullets: [
          "Écran de suivi des courriers avec échéances.",
          "Alerte d'échéance sur la fiche du courrier.",
          "Fiche d'imputation exportable en PDF.",
        ],
      },
      {
        title: "Rappels automatiques et notifications",
        paragraphs: [
          "Des rappels partent automatiquement selon des paliers d'alerte : première alerte, rappel, dernière chance, urgence, puis retard. L'interface et le traitement automatique partagent les mêmes paliers, pour qu'aucune échéance différente ne soit annoncée à deux endroits.",
        ],
        items: [
          { title: "Dans l'application", text: "Les rappels s'affichent dans les notifications, accessibles par la cloche de l'interface." },
          { title: "Par e-mail", text: "Si le canal e-mail est configuré, les agents reçoivent aussi le rappel dans leur messagerie. L'identité affichée dans ces e-mails se paramètre." },
        ],
      },
      {
        title: "Ce que l'imputation change au quotidien",
        items: [
          { title: "Responsabilité claire", text: "Un courrier n'appartient plus à « tout le monde » : chaque tâche a un acteur identifié." },
          { title: "Relance sans effort", text: "Le responsable de service n'a pas à relancer à la main chaque agent." },
          { title: "Clôture explicite", text: "La validation permet de marquer les courriers comme traités et de clore les imputations." },
        ],
      },
    ],
    faq: [
      { q: "Peut-on imputer un courrier à plusieurs personnes ?", a: "Oui. Une fiche peut porter plusieurs imputations, chacune avec son rôle, son acteur et son type." },
      { q: "Les types d'imputation sont-ils figés ?", a: "Non, ils sont paramétrables. Quelques types système existent (validation, pour suivi, en copie) et ne doivent pas être désactivés." },
      { q: "Comment sont prévenus les agents avant une échéance ?", a: "Par des rappels automatiques à plusieurs paliers, visibles dans les notifications de l'application et envoyés par e-mail si ce canal est configuré." },
      { q: "Peut-on imprimer ou exporter une imputation ?", a: "Oui. La fiche d'imputation s'exporte en PDF depuis l'écran de suivi." },
      { q: "Où trouver le coût et un échange de cadrage ?", a: "Sur la page des [tarifs](/tarifs). Pour paramétrer vos types d'imputation avec nous, passez par la page [contact](/contact)." },
    ],
    related: ["parapheur-electronique-circuit-validation", "tableau-de-bord-courrier-suivi", "gestion-courrier-bureau-ordre"],
  },
  {
    slug: "tableau-de-bord-courrier-suivi",
    metaTitle: "Tableau de bord du courrier : retards et charge | DocuPro",
    metaDescription:
      "Tableau de bord du courrier : alertes, retards, flux entrées et sorties, délais de traitement, charge par agent et par service, qualité de saisie. Personnalisable.",
    eyebrow: "Pilotage du courrier",
    h1: "Tableaux de bord du courrier : retards, flux et charge",
    intro:
      "Le tableau de bord de Docu-Courriers donne à chaque responsable une vue sur le courrier : ce qui est en retard, ce qui arrive, ce qui sort, qui porte quelle charge. Il se compose à la carte à partir de widgets. Il s'appuie sur l'[imputation et les échéances](/imputation-echeances-courrier) saisies au quotidien.",
    sections: [
      {
        title: "Les widgets disponibles",
        items: [
          { title: "Alertes", text: "Retards sur les courriers et les imputations, courriers sans imputation." },
          { title: "Files de travail", text: "Les files auxquelles vous avez accès. Leur périmètre découle des permissions de suivi du rôle." },
          { title: "Synthèse", text: "Les courriers enregistrés, archivés, en cours, avec le délai de traitement et un détail par type." },
          { title: "Flux entrées et sorties", text: "Les volumes par période, avec l'encours cumulé." },
          { title: "Répartition", text: "Une ventilation par type, statut, correspondant ou service. La part non renseignée reste visible et n'est pas fondue dans « Autres »." },
          { title: "Retards", text: "Les paliers d'échéance, l'ancienneté de l'arriéré et les retards les plus anciens, cliquables pour ouvrir la fiche." },
          { title: "Délais", text: "Les délais de traitement et le respect de l'objectif de suivi paramétré." },
          { title: "Charge", text: "La charge par agent (ouvertes, traitées, en retard) et par service, sous-services inclus." },
          { title: "Qualité de saisie", text: "Les défauts de saisie et de paramétrage qui dégradent les autres indicateurs." },
        ],
      },
      {
        title: "Un tableau de bord qui vous ressemble",
        paragraphs: [
          "La grille est personnalisable : mode édition pour ajouter, retirer ou déplacer les widgets, et réinitialisation possible. Chaque responsable compose la vue utile à son rôle, sans dépendre d'un modèle imposé.",
        ],
        bullets: [
          "Un directeur suit les retards et les flux.",
          "Un chef de service suit la charge de ses agents.",
          "Un agent du bureau d'ordre surveille la qualité de saisie.",
        ],
      },
      {
        title: "Des indicateurs honnêtes",
        paragraphs: [
          "Un indicateur n'a de valeur que si la saisie est fiable. Le widget de qualité de saisie sert précisément à repérer les défauts de saisie et de paramétrage avant qu'ils ne faussent les statistiques.",
        ],
        note: "Le tableau de bord reste vide tant qu'aucune permission de suivi n'a été attribuée au rôle : l'accès se règle dans l'administration des rôles.",
      },
      {
        title: "Au-delà du courrier",
        paragraphs: [
          "DocuPro propose aussi des tableaux de bord pour le fonds d'archives : indicateurs, répartition par type de document, par dossier ou par plan de classement, croissance du fonds. Voir la page sur le [logiciel GED et SAE](/logiciel-ged-sae).",
        ],
      },
    ],
    faq: [
      { q: "Peut-on choisir les widgets affichés ?", a: "Oui. La grille est personnalisable, avec un mode édition et une réinitialisation." },
      { q: "Pourquoi mon tableau de bord est-il vide ?", a: "Tant qu'aucune permission de suivi n'a été attribuée à votre rôle, il reste vide. Demandez à l'administrateur de les attribuer." },
      { q: "Le suivi tient-il compte des services ?", a: "Oui. La charge se lit par agent et par service, et un service inclut ses sous-services." },
      { q: "À quoi sert la qualité de saisie ?", a: "À repérer les défauts de saisie et de paramétrage qui dégraderaient les autres indicateurs, afin de les corriger." },
      { q: "Comment obtenir ces tableaux de bord ?", a: "Ils font partie de Docu-Courriers. Voir les [tarifs](/tarifs) ou [contactez-nous](/contact) pour une présentation." },
    ],
    related: ["imputation-echeances-courrier", "gestion-courrier-bureau-ordre", "parapheur-electronique-circuit-validation"],
  },
  {
    slug: "archivage-administration-publique-afrique-francophone",
    metaTitle: "Archivage dans l'administration en Afrique francophone | DocuPro",
    metaDescription:
      "Archivage dans l'administration publique en Afrique francophone : enjeux, bonnes pratiques de classement, de conservation et de communication des documents.",
    eyebrow: "Contexte administratif",
    h1: "Archivage dans l'administration en Afrique francophone",
    intro:
      "De nombreuses administrations d'Afrique francophone font face aux mêmes défis : archives papier en croissance, locaux saturés, documents difficiles à retrouver. Cette page présente des repères généraux et des bonnes pratiques d'organisation. Elle ne se substitue pas aux règles applicables à votre institution. Les outils de DocuPro sont décrits dans la page sur l'[archivage électronique et le SAE](/archivage-electronique-sae).",
    sections: [
      {
        title: "Des défis souvent partagés",
        items: [
          { title: "Des fonds papier volumineux", text: "Les dossiers s'accumulent dans des locaux qui n'ont pas été conçus pour cela, parfois exposés à l'humidité, à la poussière ou aux nuisibles." },
          { title: "Un classement qui dépend des personnes", text: "Quand l'organisation du fonds repose sur la mémoire d'un agent, son départ ou sa mutation fragilise l'accès à l'information." },
          { title: "Une circulation du courrier peu tracée", text: "Les documents passent de bureau en bureau sans trace datée, ce qui complique la reconstitution d'une affaire." },
          { title: "Des conditions de travail variables", text: "Connexion irrégulière, matériel hétérogène, équipes réduites : une solution doit rester simple à adopter." },
        ],
      },
      {
        title: "Les bonnes pratiques de l'archivage",
        paragraphs: [
          "Quel que soit le contexte, les mêmes principes reviennent dans la gestion d'un fonds d'archives. Ils valent pour le papier comme pour le numérique.",
        ],
        bullets: [
          "Un plan de classement unique, partagé et documenté, qui reflète les missions de l'institution.",
          "Des types de documents définis, avec les informations à saisir pour chacun.",
          "Une règle de conservation par type : durée d'utilité administrative, sort final, mode de destruction.",
          "Des droits d'accès proportionnés à la sensibilité des documents.",
          "Une traçabilité des consultations, des prêts et des modifications.",
          "Une distinction nette entre l'épuration documentaire et la destruction physique.",
        ],
      },
      {
        title: "Comment DocuPro s'inscrit dans cette démarche",
        items: [
          { title: "Un plan de classement paramétrable", text: "Plan de classement et dossiers en arbre, types de documents et métadonnées sont définis dans le paramétrage, avec vous." },
          { title: "Des règles de conservation par type", text: "Chaque type porte sa durée d'utilité administrative, son sort final et son mode de destruction. Voir la page sur la [DUA et le sort final](/duree-utilite-administrative-sort-final)." },
          { title: "Des droits et un audit", text: "Droits par type de document et par document, niveaux de confidentialité, journaux d'audit. Voir la page sur la [sécurité documentaire](/securite-documentaire-droits-acces)." },
          { title: "Un courrier tracé", text: "Le bureau d'ordre, l'imputation et la décharge laissent un historique daté. Voir la page sur la [gestion du courrier](/gestion-courrier-bureau-ordre)." },
        ],
      },
      {
        title: "Avancer par étapes",
        paragraphs: [
          "Une démarche réaliste commence par un état des lieux du fonds, un plan de classement validé par les services, puis une numérisation progressive par lots. Elle se prolonge par la formation des agents et la mise en place des règles de conservation.",
          "DocuPro est un outil. La réussite dépend aussi de l'organisation, des responsabilités confiées et du respect des règles propres à votre institution. Nous sommes disponibles pour cadrer le projet avec vous via la page [contact](/contact).",
        ],
      },
    ],
    faq: [
      { q: "Cette page cite-t-elle une réglementation précise ?", a: "Non. Elle donne des repères généraux. Les règles applicables à votre institution relèvent de votre cadre juridique et de vos autorités d'archives." },
      { q: "Par où commencer un projet d'archivage ?", a: "Par un état des lieux du fonds et un plan de classement validé avec les services. La numérisation vient ensuite, par lots." },
      { q: "Qu'est-ce que la durée d'utilité administrative ?", a: "C'est la durée pendant laquelle un document reste utile à l'administration. Au-delà, il apparaît dans l'écran « DUA expirés » de DocuPro." },
      { q: "L'épuration détruit-elle le document ?", a: "Non. Elle change son état documentaire. Elle ne constitue pas une destruction physique." },
      { q: "Peut-on travailler avec une connexion limitée ?", a: "DocuPro s'utilise dans un navigateur. Parlez-nous de votre contexte technique pour évaluer ce qui convient, via la page [contact](/contact)." },
      { q: "Où voir les conditions commerciales ?", a: "Sur la page des [tarifs](/tarifs)." },
    ],
    related: ["archivage-electronique-sae", "dematerialisation-administration", "duree-utilite-administrative-sort-final"],
  },
  {
    slug: "migration-ged-legacy",
    metaTitle: "Migration GED : reprendre ses documents dans DocuPro",
    metaDescription:
      "Migration d'une GED existante vers DocuPro : reprise par acquisition par lot de PDF, cadrage du plan de classement et des métadonnées avec votre équipe.",
    eyebrow: "Reprise de l'existant",
    h1: "Migration d'une GED existante vers DocuPro",
    intro:
      "Vous disposez déjà d'une GED, d'une arborescence de dossiers partagés ou d'archives numérisées, et vous envisagez de passer à DocuPro ? La reprise se prépare avec votre équipe. DocuPro ne propose pas de connecteur d'import automatique : les documents entrent par l'[acquisition par lot](/numerisation-par-qr-intercalaires), sous forme de PDF. Cette page explique comment cadrer le projet.",
    sections: [
      {
        title: "Le principe de la reprise",
        paragraphs: [
          "La reprise s'appuie sur ce que DocuPro fait déjà bien : recevoir des lots de PDF, les traiter, puis les indexer. Aucun import magique n'est promis. En contrepartie, chaque document est vérifié et indexé selon un cadre que vous maîtrisez.",
        ],
        items: [
          { title: "Des PDF en entrée", text: "Les documents à reprendre sont fournis en PDF, par exemple exportés depuis l'ancien système. Les gros fichiers sont envoyés par tronçons." },
          { title: "Un assistant en 4 étapes", text: "Destination, fichiers, traitement, indexation. Le traitement peut se relancer pour un lot." },
          { title: "Indexation contrôlée", text: "Une visionneuse PDF affiche le document à côté des champs de métadonnées. Vous appliquez les champs communs à tous les documents du lot, puis validez un document ou tout le lot." },
          { title: "Recherche dans le fonds repris", text: "Une fois les lots acquis, la recherche plein texte et les filtres avancés s'appliquent à l'ensemble du fonds." },
        ],
      },
      {
        title: "Cadrer avant de déplacer",
        paragraphs: [
          "La vraie difficulté d'une migration n'est pas technique : c'est le cadrage. Un ancien fonds reflète souvent des habitudes, des dossiers redondants et des noms de fichiers peu parlants. Profitez de la reprise pour clarifier.",
        ],
        bullets: [
          "Décrire le plan de classement cible, sous forme d'arbre, avec les services concernés.",
          "Définir les types de documents à reprendre et leurs règles de conservation.",
          "Choisir les métadonnées utiles pour chaque type : texte, nombre entier, date, texte long, oui/non ou liste de valeurs.",
          "Fixer les niveaux de confidentialité et les droits d'accès.",
          "Décider de ce qui ne sera pas repris : doublons, brouillons, documents sans valeur.",
        ],
      },
      {
        title: "Une démarche progressive",
        items: [
          { title: "Commencer par un lot pilote", text: "Un petit ensemble représentatif permet de vérifier le plan de classement, les métadonnées et les préremplissages du type de document." },
          { title: "Ajuster le paramétrage", text: "Type de document, dossier, plan de classement et confidentialité sont préremplis à partir du paramétrage du type, et restent modifiables à l'indexation." },
          { title: "Étendre lot après lot", text: "Les lots suivants reprennent le même cadre. L'ancien système reste consultable pendant la transition, selon votre organisation." },
        ],
        note: "Aucune durée de migration n'est annoncée ici : elle dépend du volume, de la qualité de l'existant et de votre disponibilité. Elle se définit ensemble, après un échange via la page [contact](/contact).",
      },
      {
        title: "Ce qu'il faut préparer côté équipe",
        paragraphs: [
          "Désignez un référent pour le plan de classement, un autre pour les métadonnées, et une personne chargée de contrôler les lots. Une migration réussie repose sur ces responsabilités claires bien plus que sur un outil. Pour les conditions commerciales, consultez les [tarifs](/tarifs).",
        ],
      },
    ],
    faq: [
      { q: "Existe-t-il un import automatique depuis mon ancienne GED ?", a: "Non. DocuPro n'annonce aucun connecteur d'import. La reprise se fait par acquisition par lot de PDF." },
      { q: "Quels formats puis-je reprendre ?", a: "Des fichiers PDF. Les gros fichiers sont envoyés par tronçons. Pour un autre format, convertissez-le d'abord en PDF." },
      { q: "Mes métadonnées existantes seront-elles conservées ?", a: "Elles se reprennent par la saisie lors de l'indexation, selon les métadonnées que vous définissez pour chaque type de document. Le cadrage sert justement à décider lesquelles garder." },
      { q: "Combien de temps dure une migration ?", a: "Cela dépend du volume et de la qualité de l'existant. Nous ne l'annonçons pas à l'avance : elle se définit avec vous." },
      { q: "Peut-on corriger un lot mal traité ?", a: "Le traitement d'un lot peut être relancé, et chaque document se valide individuellement ou par lot lors de l'indexation." },
      { q: "Qui nous accompagne dans le cadrage ?", a: "Prenez contact via la page [contact](/contact) pour préparer le plan de classement et les métadonnées avec notre équipe." },
    ],
    related: ["numerisation-par-qr-intercalaires", "logiciel-ged-sae", "ged-vs-dossiers-partages-excel"],
  },
  {
    slug: "dematerialisation-administration",
    metaTitle: "Dématérialisation de l'administration : par où commencer",
    metaDescription:
      "Dématérialisation de l'administration : numérisation, indexation, circulation et archivage des documents et du courrier, étape par étape, avec DocuPro.",
    eyebrow: "Dématérialisation",
    h1: "Dématérialisation de l'administration : par où commencer ?",
    intro:
      "Dématérialiser, ce n'est pas seulement scanner du papier. C'est construire une chaîne cohérente : numériser, indexer, faire circuler, puis archiver. DocuPro couvre ces maillons dans une seule interface web, pour les documents d'archives et pour le courrier. Pour le volet archivage, voir la page sur le [SAE](/archivage-electronique-sae).",
    sections: [
      {
        title: "La chaîne de dématérialisation",
        items: [
          { title: "Numériser", text: "L'acquisition par lot reçoit des PDF numérisés. L'écran travaille sans intercalaire : les PDF d'un lot sont fusionnés en un seul document, sans OCR ni découpage, puis indexés manuellement. L'agent de numérisation, optionnel, surveille un dossier du poste de scan." },
          { title: "Indexer", text: "Chaque document reçoit des métadonnées définies selon son type : texte, nombre entier, date, texte long, oui/non ou liste de valeurs. L'indexation s'appuie sur une visionneuse PDF." },
          { title: "Faire circuler", text: "Pour le courrier, l'enregistrement, le contrôle, l'imputation et la validation organisent la circulation entre agents. Pour les archives, le prêt et la communication encadrent la sortie d'un document." },
          { title: "Archiver", text: "Les documents sont classés dans un plan de classement et des dossiers, avec une règle de conservation par type, un contrôle d'intégrité et un historique des actions." },
        ],
      },
      {
        title: "Les erreurs à éviter",
        bullets: [
          "Numériser sans plan de classement : on déplace le désordre du papier vers l'écran.",
          "Négliger l'indexation : un document introuvable ne sert à rien, même numérisé.",
          "Oublier la circulation : un courrier scanné mais sans circuit reste sans responsable.",
          "Tout vouloir d'un coup : commencer par un service ou un type de document réduit les risques.",
          "Confondre numérisation et valeur probante : ce sujet relève de votre cadre juridique propre, que DocuPro ne remplace pas.",
        ],
      },
      {
        title: "Les bénéfices attendus",
        paragraphs: [
          "Les gains sont avant tout qualitatifs. Les documents se retrouvent par la recherche plein texte et des filtres, y compris dans le texte issu de l'OCR. Les courriers ont un responsable et une échéance. Les consultations et prêts sont tracés. Les droits d'accès limitent chaque document aux personnes habilitées.",
        ],
        items: [
          { title: "Pour les agents", text: "Moins de temps passé à chercher, un travail de suivi visible et une boîte de travail personnelle." },
          { title: "Pour les responsables", text: "Des tableaux de bord sur le courrier et sur le fonds, pour décider avec des données de terrain." },
          { title: "Pour l'institution", text: "Un fonds organisé, indépendant des personnes, avec des règles de conservation appliquées." },
        ],
      },
      {
        title: "Un déploiement par étapes",
        paragraphs: [
          "Commencez par cadrer le plan de classement et les types de documents, puis traitez un premier lot. Ajoutez ensuite le courrier, l'agent de numérisation et la formation. Si vous avez déjà un existant, voir la page sur la [migration d'une GED](/migration-ged-legacy). Pour les contextes d'administration publique, voir aussi la page sur l'[archivage en Afrique francophone](/archivage-administration-publique-afrique-francophone).",
          "Les conditions commerciales sont sur la page des [tarifs](/tarifs), et vous pouvez préparer votre projet avec nous via la page [contact](/contact).",
        ],
      },
    ],
    faq: [
      { q: "Dématérialiser, est-ce simplement scanner ?", a: "Non. Il faut aussi indexer, organiser la circulation et archiver. La numérisation n'est que le premier maillon." },
      { q: "DocuPro garantit-il la valeur légale des documents numérisés ?", a: "Non. DocuPro ne promet aucune valeur légale. Il fournit une empreinte d'intégrité, un scellement cryptographique et un historique, mais la valeur d'un document relève de votre cadre juridique." },
      { q: "Peut-on commencer par le courrier seulement ?", a: "Oui. Docu-Courriers et Docu-Archives sont deux domaines d'une même interface. Vous pouvez avancer selon vos priorités." },
      { q: "Faut-il une grande équipe pour démarrer ?", a: "Non. Un premier lot, quelques types de documents et un plan de classement validé suffisent pour démarrer." },
      { q: "Comment retrouver ensuite les documents ?", a: "Par la recherche plein texte, qui porte notamment sur le libellé, la référence et le texte OCR, avec des filtres avancés et des exports." },
      { q: "Comment cadrer notre projet ?", a: "Contactez-nous via la page [contact](/contact). Les conditions figurent sur la page des [tarifs](/tarifs)." },
    ],
    related: ["archivage-electronique-sae", "numerisation-par-qr-intercalaires", "migration-ged-legacy"],
  },
];
