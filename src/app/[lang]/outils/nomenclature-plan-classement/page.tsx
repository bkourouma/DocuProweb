import type { Metadata } from "next";
import { NamingPlanGenerator } from "@/components/tools/client-tools";
import { GoFurther } from "@/components/tools/go-further";
import { ToolShell } from "@/components/tools/tool-shell";
import { hasLocale } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { getTool, toolMetadata } from "@/lib/tools";

const SLUG = "nomenclature-plan-classement";

export async function generateMetadata({ params }: PageProps<"/[lang]/outils/nomenclature-plan-classement">): Promise<Metadata> {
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
          <h2>À quoi sert ce générateur ?</h2>
          <p>
            Un plan de classement organise vos documents en rubriques ; une règle de nommage donne à chaque fichier un nom construit de la
            même façon. Ensemble, ils rendent les documents faciles à trier, à retrouver et à échanger.
          </p>
          <h2>Comment l&apos;utiliser</h2>
          <ol>
            <li>définissez vos rubriques et sous-rubriques ;</li>
            <li>choisissez les éléments du nom de fichier et leur ordre ;</li>
            <li>consultez les exemples construits en direct, puis téléchargez le résultat.</li>
          </ol>
          <h2>Limites</h2>
          <p>
            Il ne s&apos;agit pas d&apos;un modèle officiel : vous définissez vous-même rubriques et éléments de nom. Validez le résultat
            avec les personnes concernées. Rien n&apos;est enregistré : téléchargez avant de fermer la page.
          </p>
          <h2>Aller plus loin avec DocuPro</h2>
          <p>
            Dans Docu-Archives, le plan de classement structure la base : chaque document numérisé est rattaché à sa rubrique et indexé pour
            la recherche plein-texte.
          </p>
          <GoFurther />
        </>,
        <>
          <h2>What is this generator for?</h2>
          <p>
            A filing plan organises your records into headings; a naming rule gives every file a name built the same way. Together they make
            documents easy to sort, find and share.
          </p>
          <h2>How to use it</h2>
          <ol>
            <li>define your headings and sub-headings;</li>
            <li>choose the parts of the file name and their order;</li>
            <li>look at the live examples, then download the result.</li>
          </ol>
          <h2>Limits</h2>
          <p>
            This is not an official model: you define your own headings and name parts. Validate the result with the people concerned.
            Nothing is saved: download before closing the page.
          </p>
          <h2>Going further with DocuPro</h2>
          <p>
            In Docu-Archives, the filing plan structures the database: each scanned document is attached to its heading and indexed for
            full-text search.
          </p>
          <GoFurther />
        </>,
      )}
    >
      <NamingPlanGenerator />
    </ToolShell>
  );
}
