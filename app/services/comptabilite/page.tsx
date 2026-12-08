import Pole1Header from "../../../src/assets/pages/services/Pole1/Pole1Header";
import Pole1Home from "../../../src/assets/pages/services/Pole1/Pole1Home";
import Pole1Livrable from "../../../src/assets/pages/services/Pole1/Pole1Livrable";
import Pole1Objectif from "../../../src/assets/pages/services/Pole1/Pole1Objectif";
import Contact from "../../../src/assets/pages/home/Contact";
import styles from "../../../src/assets/styles/StyleAliases.module.scss";

export const metadata = { title: "Comptabilité, fiscalité et pilotage des PME | SOCRATEA", description: "SOCRATEA sécurise la comptabilité et les obligations fiscales des PME. Vous disposez de chiffres fiables pour suivre votre activité, votre trésorerie et votre marge.", alternates: { canonical: "/services/comptabilite/" } };

export default function Page() {
  return <main id="contenu-principal"><Pole1Header /><Pole1Home /><Pole1Livrable /><Pole1Objectif /><Contact /></main>;
}
