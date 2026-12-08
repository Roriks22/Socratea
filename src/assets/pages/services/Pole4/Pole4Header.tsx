import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/juridique/juridique-desktop.webp";
const heroSocialMobile = "/images/juridique/juridique-mobile.webp";

const Pole4Header = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialJuridique}`}
      aria-labelledby="page-hero-title"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <Link href="/services/" className={`${styles.spanServices}`}>
              Nos services
            </Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page" className={`${styles.current} ${styles.currentJuridique}`}>
              Juridique
            </span>
          </nav>
          <h1 id="page-hero-title" className={`${styles.pole4} ${styles.reveal} ${styles.reveal2}`}>
            Juridique <br />
            <span>Sécuriser les étapes importantes de votre entreprise.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Approbation des comptes, modifications statutaires ou opérations
              ponctuelles : SOCRATEA vous accompagne dans les démarches
              juridiques liées à la vie de votre entreprise. Lorsque la
              situation nécessite une expertise particulière, nous travaillons
              avec votre avocat, votre notaire ou vos autres conseils pour que
              chacun intervienne au bon moment.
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
            alt=""
            width={1774}
            height={887}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default Pole4Header;
