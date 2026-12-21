import type { Metadata } from "next";
import { TransferSlipGenerator } from "@/components/tools/client-tools";
import { GoFurther } from "@/components/tools/go-further";
import { ToolShell } from "@/components/tools/tool-shell";
import { hasLocale } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { getTool, toolMetadata } from "@/lib/tools";

const SLUG = "bordereau-versement-elimination";

export async function generateMetadata({ params }: PageProps<"/[lang]/outils/bordereau-versement-elimination">): Promise<Metadata> {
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
          <h2>À quoi sert un bordereau de versement ou d&apos;élimination ?</h2>
          <p>
            Quand des documents quittent un service pour être conservés ailleurs (versement), ou quand ils sont détruits à l&apos;issue de
            leur durée de conservation (élimination), un bordereau liste ce qui a été remis ou détruit, par qui et à quelle date. C&apos;est la
            trace de l&apos;opération.
          </p>
          <h2>Comment l&apos;utiliser</h2>
          <ol>
            <li>choisissez versement ou élimination et renseignez les services concernés ;</li>
            <li>listez les documents ou les dossiers concernés ;</li>
            <li>vérifiez l&apos;aperçu, téléchargez le PDF, puis faites-le signer.</li>
          </ol>
          <h2>Limites</h2>
          <p>
            Ce modèle est un support de travail. Il ne remplace pas la procédure ni le formulaire que votre organisation ou votre autorité de
            tutelle peut exiger : vérifiez les règles applicables avant toute élimination. Rien n&apos;est enregistré.
          </p>
          <h2>Aller plus loin avec DocuPro</h2>
          <p>
            Docu-Archives suit le cycle de vie de vos dossiers jusqu&apos;au sort final et à l&apos;épuration, selon les règles de
            conservation que vous paramétrez.
          </p>
          <GoFurther />
        </>,
        <>
          <h2>What is a transfer or disposal slip for?</h2>
          <p>
            When records leave an office to be kept elsewhere (transfer), or when they are destroyed at the end of their retention period
            (disposal), a slip lists what was handed over or destroyed, by whom and on what date. It is the record of the operation.
          </p>
          <h2>How to use it</h2>
          <ol>
            <li>choose transfer or disposal and enter the offices involved;</li>
            <li>list the records or files concerned;</li>
            <li>check the preview, download the PDF, then have it signed.</li>
          </ol>
          <h2>Limits</h2>
          <p>
            This template is a working aid. It does not replace the procedure or form that your organisation or supervising authority may
            require: check the applicable rules before any disposal. Nothing is saved.
          </p>
          <h2>Going further with DocuPro</h2>
          <p>
            Docu-Archives follows the lifecycle of your files through to final disposition and disposal, according to the retention rules you
            configure.
          </p>
          <GoFurther />
        </>,
      )}
    >
      <TransferSlipGenerator />
    </ToolShell>
  );
}
