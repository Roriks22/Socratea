import Link from "next/link";
import styles from "./not-found.module.scss";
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
    <main id="contenu-principal" tabIndex={-1} className={styles.notFound}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.code} aria-hidden="true">
          <span>4</span>
          <span className={styles.zero}>
            <span className={styles.zeroInner}>0</span>
          </span>
          <span>4</span>
        </div>

        <section className={styles.content} aria-labelledby="not-found-title">
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            Erreur 404
          </p>
          <h1 id="not-found-title">Cette page s&apos;est égarée.</h1>
          <p className={styles.description}>
            L&apos;adresse que vous avez suivie n&apos;existe pas ou a été déplacée.
            Retrouvez ici les chemins principaux de SOCRATEA.
          </p>

          <div className={styles.actions}>
            <Link href="/" className={styles.primary}>
              Retour à l&apos;accueil
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link href="/services/" className={styles.secondary}>
              Découvrir nos services
            </Link>
          </div>

          <nav className={styles.links} aria-label="Pages principales">
            <Link href="/methode/">Notre méthode</Link>
            <Link href="/apropos/">À propos</Link>
            <Link href="/contact/">Nous contacter</Link>
          </nav>
        </section>
      </div>
    </main>
  );
}
