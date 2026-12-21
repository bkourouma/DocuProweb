import type { Metadata } from "next";
import { RetentionCalculator } from "@/components/tools/client-tools";
import { GoFurther } from "@/components/tools/go-further";
import { ToolShell } from "@/components/tools/tool-shell";
import { hasLocale } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { getTool, toolMetadata } from "@/lib/tools";

const SLUG = "duree-utilite-administrative";

export async function generateMetadata({ params }: PageProps<"/[lang]/outils/duree-utilite-administrative">): Promise<Metadata> {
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
          <h2>À quoi sert ce calculateur ?</h2>
          <p>
            La durée d&apos;utilité administrative est le temps pendant lequel un document reste utile à son service avant qu&apos;on décide de
            son sort final : conservation, tri ou élimination. Ce calculateur ajoute la durée que vous fixez à une date de départ pour donner
            la date d&apos;échéance.
          </p>
          <h2>Comment l&apos;utiliser</h2>
          <ol>
            <li>indiquez la date de départ de la durée (par exemple la clôture du dossier) ;</li>
            <li>saisissez la durée de conservation prévue par votre calendrier de conservation ;</li>
            <li>choisissez le sort final prévu et lisez l&apos;échéance, avec le détail du calcul.</li>
          </ol>
          <h2>Limites</h2>
          <p>
            L&apos;outil n&apos;impose aucune durée et ne connaît aucune règle légale : c&apos;est à vous de saisir les valeurs de votre
            organisation. Pour une obligation précise, rapprochez-vous de votre service juridique ou de vos archives. Rien n&apos;est
            enregistré.
          </p>
          <h2>Aller plus loin avec DocuPro</h2>
          <p>
            Dans Docu-Archives, vous paramétrez vos règles de conservation une fois : chaque dossier est suivi jusqu&apos;à son sort final
            et à l&apos;épuration.
          </p>
          <GoFurther />
        </>,
        <>
          <h2>What is this calculator for?</h2>
          <p>
            The administrative retention period is the time during which a record remains useful to its office before a decision is made on its
            final disposition: keep, review or destroy. This calculator adds the period you set to a start date to give the due date.
          </p>
          <h2>How to use it</h2>
          <ol>
            <li>enter the start date of the period (for example the closing of the file);</li>
            <li>enter the retention period set by your retention schedule;</li>
            <li>choose the planned final disposition and read the due date, with the calculation detail.</li>
          </ol>
          <h2>Limits</h2>
          <p>
            The tool imposes no period and knows no legal rule: you enter your organisation&apos;s own values. For a specific obligation,
            check with your legal or records team. Nothing is saved.
          </p>
          <h2>Going further with DocuPro</h2>
          <p>
            In Docu-Archives, you set your retention rules once: each file is followed through to its final disposition and
            disposal.
          </p>
          <GoFurther />
        </>,
      )}
    >
      <RetentionCalculator />
    </ToolShell>
  );
}
