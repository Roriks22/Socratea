import MethodeHeader from "../../src/assets/pages/method/MethodeHeader";
import MethodeEtapes from "../../src/assets/pages/method/MethodeEtapes";
import MethodeHome from "../../src/assets/pages/method/MethodeHome";
import Contact from "../../src/assets/pages/home/Contact";
import styles from "../../src/assets/styles/StyleAliases.module.scss";

export const metadata = {
  title: "Notre méthode | SOCRATEA, cabinet d'expertise comptable",
  description:
    "Découvrez la méthode SOCRATEA : une expertise comptable fondée sur la proximité, la compréhension de votre entreprise, des chiffres utiles et un accompagnement adapté à vos besoins.",
  alternates: { canonical: "/methode/" },
};

export default function Page() {
  return (
    <main id="contenu-principal">
      <MethodeHeader />
      <MethodeEtapes />
      <MethodeHome />
      <Contact />
    </main>
  );
}
