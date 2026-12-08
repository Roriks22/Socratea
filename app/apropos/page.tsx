import AproposHeader from "../../src/assets/pages/about/AproposHeader";
import AproposHome from "../../src/assets/pages/about/AproposHome";
import AproposConviction from "../../src/assets/pages/about/AproposConviction";
import AproposSocratea from "../../src/assets/pages/about/AproposSocratea";
import AproposLocal from "../../src/assets/pages/about/AproposLocal";
import Contact from "../../src/assets/pages/home/Contact";
import styles from "../../src/assets/styles/StyleAliases.module.scss";
export const metadata = { title: "À propos de SOCRATEA | Julien Jacquesson, expert-comptable", description: "Découvrez Julien Jacquesson, expert-comptable et fondateur de SOCRATEA, son parcours entre audit et direction financière et sa vision de l'accompagnement des entreprises.", alternates: { canonical: "/apropos/" } };
export default function Page() { return <main id="contenu-principal"><AproposHeader /><AproposHome /><AproposConviction /><AproposSocratea /><AproposLocal /><Contact /></main>; }
