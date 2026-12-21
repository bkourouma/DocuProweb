import type { Metadata } from "next";
import { VolumetryEstimator } from "@/components/tools/client-tools";
import { GoFurther } from "@/components/tools/go-further";
import { ToolShell } from "@/components/tools/tool-shell";
import { hasLocale } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { getTool, toolMetadata } from "@/lib/tools";

const SLUG = "volumetrie-numerisation";

export async function generateMetadata({ params }: PageProps<"/[lang]/outils/volumetrie-numerisation">): Promise<Metadata> {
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
          <h2>À quoi sert cet estimateur ?</h2>
          <p>
            Avant de lancer un projet de numérisation, il faut savoir combien de pages seront traitées et quel espace de stockage elles
            occuperont. Cet outil multiplie vos quantités par vos hypothèses et affiche chaque étape du calcul.
          </p>
          <h2>Comment l&apos;utiliser</h2>
          <ol>
            <li>saisissez vos quantités (par exemple le nombre de boîtes ou de dossiers) ;</li>
            <li>indiquez vos hypothèses : pages par unité, résolution (dpi), mode couleur et compression ;</li>
            <li>lisez l&apos;estimation du nombre de pages et du volume de stockage.</li>
          </ol>
          <h2>Limites</h2>
          <p>
            Le résultat est un ordre de grandeur, aussi bon que vos hypothèses : aucune valeur moyenne n&apos;est imposée. Mesurez quelques
            échantillons de vos propres documents, avec vos réglages de numérisation, et reportez ces mesures. Rien n&apos;est enregistré.
          </p>
          <h2>Aller plus loin avec DocuPro</h2>
          <p>
            Une fois vos documents numérisés et stockés, Docu-Archives sert à les gérer, les rechercher et les conserver dans la durée.
          </p>
          <GoFurther />
        </>,
        <>
          <h2>What is this estimator for?</h2>
          <p>
            Before starting a digitisation project, you need to know how many pages will be processed and how much storage they will use. This
            tool multiplies your quantities by your assumptions and shows every step of the calculation.
          </p>
          <h2>How to use it</h2>
          <ol>
            <li>enter your quantities (for example the number of boxes or files);</li>
            <li>enter your assumptions: pages per unit, resolution (dpi), colour mode and compression;</li>
            <li>read the estimate of the page count and storage volume.</li>
          </ol>
          <h2>Limits</h2>
          <p>
            The result is an order of magnitude, only as good as your assumptions: no average value is imposed. Measure a few samples of your
            own documents, with your scanning settings, and enter those measurements. Nothing is saved.
          </p>
          <h2>Going further with DocuPro</h2>
          <p>
            Once your documents are scanned and stored, Docu-Archives is used to manage, search and preserve them over time.
          </p>
          <GoFurther />
        </>,
      )}
    >
      <VolumetryEstimator />
    </ToolShell>
  );
}
