import Pole4Header from "../../../src/assets/pages/services/Pole4/Pole4Header";
import Pole4Formalites from "../../../src/assets/pages/services/Pole4/Pole4Formalites";
import Pole4Operations from "../../../src/assets/pages/services/Pole4/Pole4Operations";
import Pole4Sens from "../../../src/assets/pages/services/Pole4/Pole4Sens";
import Contact from "../../../src/assets/pages/home/Contact";
import styles from "../../../src/assets/styles/StyleAliases.module.scss";

export const metadata = { title: "Secrétariat juridique des sociétés | SOCRATEA", description: "SOCRATEA vous accompagne dans le secrétariat juridique courant de votre société : approbation des comptes, affectation du résultat et modifications statutaires.", alternates: { canonical: "/services/juridique/" } };

export default function Page() {
  return <main id="contenu-principal"><Pole4Header /><Pole4Formalites /><Pole4Operations /><Pole4Sens /><Contact /></main>;
}
