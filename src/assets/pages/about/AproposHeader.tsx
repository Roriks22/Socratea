import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/socratea-logo.webp";
const heroSocialMobile = "/images/socratea-logo.webp";

const AproposHeader = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialApropos}`}
      aria-label="Présentation de l'expert-comptable Julien Jacquesson et du cabinet d'expertise comptable SOCRATEA"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">À propos</span>
          </nav>
          <h1 className={`${styles.pageHeroH1} ${styles.reveal} ${styles.reveal2}`}>
            Julien Jacquesson <br />
            <span>Expert-comptable</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Quatorze années entre l’audit et la direction financière ont
              façonné une conviction : des comptes fiables sont indispensables,
              mais ils prennent toute leur valeur lorsqu’ils aident à décider.
            </p>
          </div>
        </div>
        <picture
          className={`${styles.socialHeroVisual} ${styles.revealRight}`}
          aria-hidden="true"
        >
          <source media="(max-width: 900px)" srcSet={heroSocialMobile} />

          <Image
            src={heroSocialDesktop}
            alt="Logo du cabinet d'expertise comptable SOCRATEA"
            width={631}
            height={598}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default AproposHeader;
