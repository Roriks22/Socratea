import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const MentionsHeader = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialMention}`}
      aria-labelledby="mentions-legales-title"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">Mentions légales</span>
          </nav>
          <h1
            id="mentions-legales-title"
            className={`${styles.pageHeroH1} ${styles.reveal} ${styles.reveal2}`}
          >
            Mentions <br />
            <span>légales.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Retrouvez ici les informations relatives à l’éditeur, à
              l’hébergement et au fonctionnement du site SOCRATEA.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentionsHeader;
