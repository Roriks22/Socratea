import CabinetsHeader from "../../src/assets/pages/for-cabinets/CabinetsHeader";
import CabinetsHome from "../../src/assets/pages/for-cabinets/CabinetsHome";
import CabinetsObjectifs from "../../src/assets/pages/for-cabinets/CabinetsObjectifs";
import CabinetsCollaboration from "../../src/assets/pages/for-cabinets/CabinetsCollaboration";
import CabinetsApproche from "../../src/assets/pages/for-cabinets/CabinetsApproche";
import CabinetsDeroulement from "../../src/assets/pages/for-cabinets/CabinetsDeroulement";
import CabinetsContact from "../../src/assets/pages/for-cabinets/CabinetsContact";
import styles from "../../src/assets/styles/StyleAliases.module.scss";
export const metadata = { title: "Automatisation et organisation des cabinets comptables | SOCRATEA", description: "SOCRATEA aide les cabinets d'expertise comptable à organiser leurs flux, à automatiser les tâches répétitives et à développer des outils adaptés à leur fonctionnement.", alternates: { canonical: "/pour-les-cabinets/" } };
export default function Page() { return <main id="contenu-principal"><CabinetsHeader /><CabinetsHome /><CabinetsObjectifs /><CabinetsCollaboration /><CabinetsApproche /><CabinetsDeroulement /><CabinetsContact /></main>; }
