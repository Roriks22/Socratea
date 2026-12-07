import Header from "../src/assets/pages/home/Header";
import HeaderTexte from "../src/assets/pages/home/HeaderTexte";
import Home from "../src/assets/pages/home/Home";
import Livrables from "../src/assets/pages/home/Livrables";
import Services from "../src/assets/pages/home/Services";
import Apropos from "../src/assets/pages/home/Apropos";
import Contact from "../src/assets/pages/home/Contact";
import styles from "../src/assets/styles/StyleAliases.module.scss";

export const metadata = {
  title: "SOCRATEA | Expert-comptable à Amiens et partout en France",
  description:
    "SOCRATEA est un cabinet d'expertise comptable près d'Amiens. Nous accompagnons les PME partout en France en comptabilité, fiscalité, pilotage, paie, juridique et automatisation.",
};

export default function Page() {
  return (
    <main id="contenu-principal">
      <Header />
      <HeaderTexte />
      <Home />
      <Livrables />
      <Services />
      <Apropos />
      <Contact />
    </main>
  );
}
