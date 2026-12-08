import QuestionsHeader from "../../src/assets/pages/faq/QuestionsHeader";
import FAQHome from "../../src/assets/pages/faq/FAQHome";
import FAQFooter from "../../src/assets/pages/faq/FAQFooter";
import styles from "../../src/assets/styles/StyleAliases.module.scss";
export const metadata = { title: "Questions fréquentes | SOCRATEA", description: "Retrouvez les réponses aux questions fréquentes concernant l'accompagnement de SOCRATEA, la comptabilité, le pilotage, la paie, le juridique et nos services.", alternates: { canonical: "/questions-frequentes/" } };
export default function Page() {
  const faq = [
    ["Quelles entreprises accompagnez-vous ?", "SOCRATEA accompagne des entreprises aux activités et aux tailles variées. Notre approche prend tout son sens lorsque les besoins de structuration, de pilotage ou d’organisation se renforcent."],
    ["Intervenez-vous uniquement autour d’Amiens ?", "Non. SOCRATEA est installé près d’Amiens, mais peut accompagner des entreprises partout en France grâce à une organisation largement dématérialisée."],
    ["Comment se déroule un changement d’expert-comptable ?", "SOCRATEA organise la reprise du dossier, les échanges avec le précédent cabinet et les transmissions nécessaires dans le respect des règles professionnelles."],
    ["Comment se passe le premier rendez-vous ?", "Le premier échange dure environ 30 minutes. Il permet de comprendre votre activité, votre organisation et vos attentes. Ce rendez-vous est sans engagement."],
    ["Que peut prendre en charge SOCRATEA ?", "La mission peut couvrir la comptabilité, la fiscalité, le pilotage, la paie, le juridique courant ainsi que l’organisation et l’automatisation de certains processus."],
    ["Comment les honoraires sont-ils déterminés ?", "Les honoraires dépendent de votre activité, de votre organisation, du volume à traiter, des outils utilisés et du niveau d’accompagnement souhaité."],
    ["Aurai-je un interlocuteur identifié ?", "Oui. Vous échangez avec un interlocuteur qui connaît votre entreprise, votre organisation et les sujets en cours."],
    ["Prenez-vous également en charge la paie et le juridique ?", "Oui, selon les besoins définis dans votre mission : paie, déclarations sociales, secrétariat juridique courant et certaines évolutions de société."],
    ["Qu’est-ce que le Flash mensuel J+5 ?", "Le Flash mensuel permet de suivre régulièrement des indicateurs comme la trésorerie, le chiffre d’affaires, la marge, les charges ou la rentabilité."],
    ["Le Flash mensuel J+5 est-il proposé à toutes les entreprises ?", "Oui, sous réserve d’adapter le rythme à l’organisation, à la qualité des flux et aux contrôles nécessaires."],
    ["Devrai-je changer tous mes outils ?", "Non. SOCRATEA part de votre organisation et des outils existants, puis propose des changements uniquement lorsqu’ils apportent un bénéfice concret."],
    ["SOCRATEA peut-il automatiser certains processus ?", "Oui. SOCRATEA peut intervenir sur les tâches répétitives, les doubles saisies, les validations ou les informations qui circulent entre plusieurs outils."],
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.socratea.net/questions-frequentes/#faq",
    mainEntity: faq.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: {
        "@type": "Answer",
        text,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main id="contenu-principal">
        <QuestionsHeader />
        <FAQHome />
        <FAQFooter />
      </main>
    </>
  );
}
