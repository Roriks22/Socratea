import MentionsHeader from "../../src/assets/pages/legal/MentionsHeader";
import MentionsHome from "../../src/assets/pages/legal/MentionsHome";
import styles from "../../src/assets/styles/StyleAliases.module.scss";
export const metadata = { title: "Mentions légales | SOCRATEA", description: "Consultez les mentions légales du site internet du cabinet d'expertise comptable SOCRATEA.", alternates: { canonical: "/mentions-legales/" } };
export default function Page() { return <main id="contenu-principal"><MentionsHeader /><MentionsHome /></main>; }
