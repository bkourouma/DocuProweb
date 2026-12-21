import type { Metadata } from "next";
import { DividerSheetGenerator } from "@/components/tools/client-tools";
import { GoFurther } from "@/components/tools/go-further";
import { ToolShell } from "@/components/tools/tool-shell";
import { hasLocale } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { getTool, toolMetadata } from "@/lib/tools";

const SLUG = "intercalaires-qr";

export async function generateMetadata({ params }: PageProps<"/[lang]/outils/intercalaires-qr">): Promise<Metadata> {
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
          <h2>À quoi sert une feuille d&apos;intercalaires à QR ?</h2>
          <p>
            Un intercalaire à QR code est un séparateur papier : glissé entre deux dossiers ou deux lots, il marque le début d&apos;un nouvel
            ensemble et aide à organiser, trier et repérer vos documents. Le QR code porte la référence de votre choix.
          </p>
          <h2>Comment l&apos;utiliser</h2>
          <ol>
            <li>choisissez un préfixe et la plage de numéros à produire ;</li>
            <li>vérifiez l&apos;aperçu de la feuille ;</li>
            <li>téléchargez le PDF, imprimez-le et insérez les intercalaires entre vos dossiers ou vos lots.</li>
          </ol>
          <h2>Limites</h2>
          <p>
            Le contenu du QR est libre : par défaut, le préfixe et le numéro. Vous l&apos;utilisez avec votre propre organisation. Faites un
            essai sur quelques pages avant d&apos;imprimer en grande quantité. L&apos;outil fonctionne dans votre navigateur et ne
            conserve rien.
          </p>
          <h2>Aller plus loin avec DocuPro</h2>
          <p>
            Docu-Archives sert à gérer, rechercher et conserver vos documents une fois numérisés. Le mode de traitement par QR existe côté
            serveur de DocuPro mais n&apos;est pas proposé à l&apos;écran actuel : à voir en démonstration.
          </p>
          <GoFurther />
        </>,
        <>
          <h2>What is a QR divider sheet for?</h2>
          <p>
            A QR code divider is a paper separator: slipped between two files or two batches, it marks the start of a new set and helps you
            organise, sort and locate your documents. The QR code carries the reference of your choice.
          </p>
          <h2>How to use it</h2>
          <ol>
            <li>choose a prefix and the range of numbers to produce;</li>
            <li>check the sheet preview;</li>
            <li>download the PDF, print it and insert the dividers between your files or batches.</li>
          </ol>
          <h2>Limits</h2>
          <p>
            The QR content is free: by default, the prefix and the number. You use it with your own organisation. Run a test on a few pages
            before printing in quantity. The tool runs in your browser and stores nothing.
          </p>
          <h2>Going further with DocuPro</h2>
          <p>
            Docu-Archives is for managing, searching and preserving your documents once scanned. The QR processing mode exists on the DocuPro
            server side but is not offered on the current screen: ask about it in a demo.
          </p>
          <GoFurther />
        </>,
      )}
    >
      <DividerSheetGenerator />
    </ToolShell>
  );
}
