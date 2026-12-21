import type { Metadata } from "next";
import { MailAckGenerator } from "@/components/tools/client-tools";
import { GoFurther } from "@/components/tools/go-further";
import { ToolShell } from "@/components/tools/tool-shell";
import { hasLocale } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { getTool, toolMetadata } from "@/lib/tools";

const SLUG = "accuse-reception-courrier";

export async function generateMetadata({ params }: PageProps<"/[lang]/outils/accuse-reception-courrier">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return toolMetadata(SLUG, lang);
}

export default async function Page() {
  const { locale, t } = await getI18n();
  return (
    <ToolShell
      tool={getTool(SLUG, locale)}
      about={t(
        <>
          <h2>À quoi sert un accusé de réception de courrier ?</h2>
          <p>
            L&apos;accusé de réception confirme à l&apos;expéditeur que son courrier est bien arrivé, à telle date, chez tel destinataire.
            Il sert de preuve de dépôt ou de réception dans les échanges entre services ou avec des tiers.
          </p>
          <h2>Comment l&apos;utiliser</h2>
          <ol>
            <li>renseignez l&apos;expéditeur, le destinataire, l&apos;objet et la date de réception ;</li>
            <li>vérifiez l&apos;aperçu ;</li>
            <li>téléchargez le PDF, puis signez-le et remettez-le ou envoyez-le.</li>
          </ol>
          <h2>Limites</h2>
          <p>
            L&apos;accusé atteste seulement la réception : il ne dit rien de la suite donnée au courrier. L&apos;outil fonctionne dans votre
            navigateur et ne conserve aucune donnée : gardez votre propre exemplaire.
          </p>
          <h2>Aller plus loin avec DocuPro</h2>
          <p>
            Dans Docu-Courriers, le bureau d&apos;ordre enregistre chaque courrier, l&apos;impute au bon service et suit les échéances de
            réponse.
          </p>
          <GoFurther />
        </>,
        <>
          <h2>What is a mail acknowledgement of receipt for?</h2>
          <p>
            The acknowledgement confirms to the sender that their letter arrived, on a given date, with a given recipient. It serves as proof
            of delivery or receipt in exchanges between offices or with third parties.
          </p>
          <h2>How to use it</h2>
          <ol>
            <li>enter the sender, the recipient, the subject and the date received;</li>
            <li>check the preview;</li>
            <li>download the PDF, then sign it and hand it over or send it.</li>
          </ol>
          <h2>Limits</h2>
          <p>
            The acknowledgement only attests receipt: it says nothing about the follow-up given to the letter. The tool runs in your browser
            and stores no data: keep your own copy.
          </p>
          <h2>Going further with DocuPro</h2>
          <p>
            In Docu-Courriers, the registry logs each letter, assigns it to the right office and tracks reply deadlines.
          </p>
          <GoFurther />
        </>,
      )}
    >
      <MailAckGenerator />
    </ToolShell>
  );
}
