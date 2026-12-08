import ConfidentialiteHeader from "../../src/assets/pages/privacy/ConfidentialiteHeader";
import ConfidentialiteHome from "../../src/assets/pages/privacy/ConfidentialiteHome";
import styles from "../../src/assets/styles/StyleAliases.module.scss";
export const metadata = { title: "Politique de confidentialité | SOCRATEA", description: "Consultez la politique de confidentialité et les informations relatives à la protection des données personnelles du site SOCRATEA.", alternates: { canonical: "/confidentialite/" } };
export default function Page() { return <main id="contenu-principal"><ConfidentialiteHeader /><ConfidentialiteHome /></main>; }
