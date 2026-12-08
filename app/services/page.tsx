import ServicesHeader from "../../src/assets/pages/services/ServicesHeader";
import ServicesPoles from "../../src/assets/pages/services/ServicesPoles";
import ServicesForfait from "../../src/assets/pages/services/ServicesForfait";
import ServicesCabinets from "../../src/assets/pages/services/ServicesCabinets";
import Contact from "../../src/assets/pages/home/Contact";
import styles from "../../src/assets/styles/StyleAliases.module.scss";

export const metadata = {
  title: "Expertise comptable, pilotage et conseil | SOCRATEA",
  description:
    "Avec SOCRATEA, les PME disposent d'un accompagnement en comptabilité, fiscalité et pilotage. Le cabinet intervient aussi en paie,juridique et automatisation des flux.",
  alternates: { canonical: "/services/" },
};

export default function Page() {
  return (
    <main id="contenu-principal">
      <ServicesHeader />
      <ServicesPoles />
      <ServicesForfait />
      <ServicesCabinets />
      <Contact />
    </main>
  );
}
