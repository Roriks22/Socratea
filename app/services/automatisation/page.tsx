import Pole2Header from "../../../src/assets/pages/services/Pole2/Pole2Header";
import Pole2Home from "../../../src/assets/pages/services/Pole2/Pole2Home";
import Pole2Deroulement from "../../../src/assets/pages/services/Pole2/Pole2Deroulement";
import Pole2Objectif from "../../../src/assets/pages/services/Pole2/Pole2Objectif";
import Pole2Contexte from "../../../src/assets/pages/services/Pole2/Pole2Contexte";
import Contact from "../../../src/assets/pages/home/Contact";
import styles from "../../../src/assets/styles/StyleAliases.module.scss";

export const metadata = { title: "Automatisation des processus et des flux | SOCRATEA", description: "SOCRATEA simplifie vos processus, automatise les tâches répétitives et connecte vos outils pour fiabiliser vos données et faire gagner du temps à vos équipes.", alternates: { canonical: "/services/automatisation/" } };

export default function Page() {
  return <main id="contenu-principal"><Pole2Header /><Pole2Home /><Pole2Deroulement /><Pole2Objectif /><Pole2Contexte /><Contact /></main>;
}
