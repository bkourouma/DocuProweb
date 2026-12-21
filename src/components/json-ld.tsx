import { localizeHref, type Locale } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { getActivePacks } from "@/lib/pricing";
import { contact, docuproProfiles, legal, postalAddress, SITE_URL } from "@/lib/site";

// Données structurées schema.org : aident Google à comprendre qui édite le site et ce qui est vendu.

/** Adresse absolue dans la langue voulue (accueil français = racine du site) */
function absolute(locale: Locale, path: string) {
  const href = localizeHref(locale, path);
  return href === "/" ? SITE_URL : `${SITE_URL}${href}`;
}

/** Bloc JSON-LD quelconque (fil d'Ariane, FAQ…), avec le même échappement. */
export function JsonLd({ data }: { data: object }) {
  return <Script data={data} />;
}

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // « < » échappé pour éviter toute injection de balise
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export async function OrganizationJsonLd() {
  const { t } = await getI18n();
  // Même description que SoftwareJsonLd (déjà publiée sur le site)
  const description = t(
    "GED / SAE : Docu-Archives (numérisation, indexation, recherche, archivage) et Docu-Courriers (courrier arrivée et départ, imputation, parapheur, échéances), avec l'assistant DocuPro IA.",
    "Document management and electronic archiving: Docu-Archives (scanning, indexing, search, archiving) and Docu-Courriers (incoming and outgoing mail, assignment, signature folder, due dates), with the DocuPro IA assistant.",
  );
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "DocuPro",
            description,
            url: SITE_URL,
            logo: `${SITE_URL}/apple-icon.png`,
            // Profil officiel de DocuPro (src/lib/site.ts). Les profils d'Alliance ne figurent pas ici : ils vont à l'éditeur (parentOrganization).
            sameAs: docuproProfiles,
            parentOrganization: {
              "@type": "Organization",
              "@id": legal.publisherEntityId,
              name: legal.publisher,
              legalName: legal.publisherLegalName,
              alternateName: legal.publisherLegalName,
              url: legal.publisherSite,
              foundingDate: legal.publisherFoundingYear,
              sameAs: legal.publisherProfiles,
              identifier: [
                { "@type": "PropertyValue", propertyID: "RCCM", value: legal.rccm },
                { "@type": "PropertyValue", propertyID: "Compte contribuable", value: legal.taxId },
              ],
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: contact.phone.replace(/\s/g, ""),
              email: contact.email,
              contactType: "sales",
              areaServed: "CI",
              availableLanguage: ["French", "English"],
            },
            address: { "@type": "PostalAddress", ...postalAddress },
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            // Toujours l'accueil français (langue par défaut, x-default) : y mettre /en ferait préférer l'anglais pour la marque
            url: SITE_URL,
            name: "DocuPro",
            description,
            inLanguage: ["fr-CI", "en"],
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        ],
      }}
    />
  );
}

export async function SoftwareJsonLd() {
  const { locale, t } = await getI18n();
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "DocuPro",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: absolute(locale, "/"),
        inLanguage: ["fr-CI", "en"],
        description: t(
          "GED / SAE : Docu-Archives (numérisation, indexation, recherche, archivage) et Docu-Courriers (courrier arrivée et départ, imputation, parapheur, échéances), avec l'assistant DocuPro IA.",
          "Document management and electronic archiving: Docu-Archives (scanning, indexing, search, archiving) and Docu-Courriers (incoming and outgoing mail, assignment, signature folder, due dates), with the DocuPro IA assistant.",
        ),
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: getActivePacks(locale).map((p) => ({
          "@type": "Offer",
          name: t(`Pack ${p.name}`, `${p.name} pack`),
          description: t(
            `${p.audience}. Inclus : ${p.included}. Premier mois offert, sans engagement.`,
            `${p.audience}. Included: ${p.included}. First month free, no commitment.`,
          ),
          price: p.monthly,
          priceCurrency: "XOF",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: p.monthly,
            priceCurrency: "XOF",
            unitCode: "MON",
            valueAddedTaxIncluded: false,
          },
          url: absolute(locale, "/tarifs"),
          // Logiciel en ligne : l'offre est disponible à la souscription
          availability: "https://schema.org/InStock",
        })),
      }}
    />
  );
}
