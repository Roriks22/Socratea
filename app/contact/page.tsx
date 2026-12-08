import ContactHeader from "../../src/assets/pages/contact/ContactHeader";
import ContactFAQ from "../../src/assets/pages/contact/ContactFAQ";
import ContactFormulaire from "../../src/assets/pages/contact/ContactFormulaire";
import ContactAgenda from "../../src/assets/pages/contact/ContactAgenda";
import styles from "../../src/assets/styles/StyleAliases.module.scss";
export const metadata = { title: "Contact | Prendre rendez-vous avec SOCRATEA", description: "Vous avez une question sur votre comptabilité ou le pilotage de votre entreprise ? Prenez contact avec Julien Jacquesson, expert-comptable et fondateur de SOCRATEA.", alternates: { canonical: "/contact/" } };
export default function Page() { return <main id="contenu-principal"><ContactHeader /><ContactFAQ /><ContactFormulaire /><ContactAgenda /></main>; }
