import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const ConfidentialiteHeader = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialConfidentialite}`}
      aria-labelledby="politique-confidentialite-title"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">Politique de confidentialité</span>
          </nav>
          <h1
            id="politique-confidentialite-title"
            className={`${styles.pageHeroH1} ${styles.reveal} ${styles.reveal2}`}
          >
            Politique <br /> <span>de confidentialité.</span>{" "}
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Le cabinet SOCRATEA veille à la protection de vos données
              personnelles. Cette page vous explique quelles informations
              peuvent être recueillies sur le site, pourquoi elles sont
              utilisées, combien de temps elles sont conservées et quels sont
              vos droits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConfidentialiteHeader;
