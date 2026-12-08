import Pole3Header from "../../../src/assets/pages/services/Pole3/Pole3Header";
import Pole3Positionnement from "../../../src/assets/pages/services/Pole3/Pole3Positionnement";
import Pole3Couverture from "../../../src/assets/pages/services/Pole3/Pole3Couverture";
import Pole3Objectif from "../../../src/assets/pages/services/Pole3/Pole3Objectif";
import Contact from "../../../src/assets/pages/home/Contact";
import styles from "../../../src/assets/styles/StyleAliases.module.scss";

export const metadata = { title: "Gestion de la paie et suivi social | SOCRATEA", description: "SOCRATEA coordonne votre gestion de la paie et les obligations sociales associées : collecte des variables, bulletins de paie, déclarations sociales et suivi des échéances.", alternates: { canonical: "/services/paie/" } };

export default function Page() {
  return <main id="contenu-principal"><Pole3Header /><Pole3Positionnement /><Pole3Couverture /><Pole3Objectif /><Contact /></main>;
}
