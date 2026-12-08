import RevealOnScroll from "../../components/RevealOnScroll";
import Link from "next/link";
import styles from "../../styles/StyleAliases.module.scss";

const CabinetsContact = () => {
  RevealOnScroll();

  return (
    <section
      className={`${styles.cabinetsContact}`}
      aria-labelledby="cabinets-contact-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionCabinetsContact} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow} ${styles.spanCabinet}`}>Collaborer avec SOCRATEA</span>
          <h2>
            Un dossier à renforcer ?
            <br />
            Une idée à concrétiser ?
          </h2>
          <p>
            Parlons simplement de votre besoin. En quelques échanges, nous
            pourrons déterminer si SOCRATEA peut compléter votre équipe ou vous
            aider à faire évoluer l’organisation de votre cabinet.
          </p>
        </div>
        <div className={`${styles.heroCtaGroup} ${styles.revealLeft}`}>
          <Link href="/contact/#agenda" className={`${styles.btn} ${styles.btnPrimary}`}>
            Prendre rendez-vous
            <svg
              className={`${styles.arrow}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>

          <Link href="/contact/#formulaire" className={`${styles.btn} ${styles.btnSecondary} ${styles.onDark}`}>
            Nous écrire
          </Link>
        </div>
        <div className={`${styles.contactFin} ${styles.reveal} ${styles.reveal3}`}>
          Ou par écrit -
          <a href="mailto:julien.jacquesson@socratea.net">
            julien.jacquesson@socratea.net
          </a>
          <span className={`${styles.sep}`}>|</span>
          <a href="tel:+33768775524">07 68 77 55 24</a>
        </div>
      </div>
    </section>
  );
};

export default CabinetsContact;
