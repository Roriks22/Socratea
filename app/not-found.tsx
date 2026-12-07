import styles from "../src/assets/styles/StyleAliases.module.scss";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page introuvable | SOCRATEA",
  description: "La page demandée n'existe pas ou n'est plus disponible.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main id="contenu-principal" tabIndex={-1} style={{ minHeight: "60vh", padding: "120px 24px" }}>
      <h1>Page introuvable</h1>
      <p>La page demandée n&apos;existe pas ou n&apos;est plus disponible.</p>
      <a href="/">Retour à l&apos;accueil</a>
    </main>
  );
}
