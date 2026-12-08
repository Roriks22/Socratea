import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/services.webp";

const ServicesHeader = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialServices}`}
      aria-labelledby="page-hero-title"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">Nos services</span>
          </nav>
          <h1 id="page-hero-title" className={`${styles.heroInnerH1} ${styles.reveal} ${styles.reveal2}`}>
            Expert-comptable près d’Amiens. <br />
            <span>Quatre expertises pour piloter votre entreprise.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              La comptabilité et le pilotage forment le socle de notre
              intervention. Selon vos besoins, SOCRATEA vous accompagne aussi
              dans l’organisation et l’automatisation de vos flux, la paie et le
              juridique courant. Vous bénéficiez ainsi d’un accompagnement
              cohérent, sans multiplier les interlocuteurs ni traiter chaque
              sujet séparément.
            </p>
          </div>
        </div>
        <picture
          className={`${styles.socialHeroVisual} ${styles.revealRight}`}
          aria-hidden="true"
        >
          <source media="(max-width: 900px)" srcSet={heroSocialDesktop} />

          <Image
            src={heroSocialDesktop}
            alt=""
            width={642}
            height={489}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default ServicesHeader;
