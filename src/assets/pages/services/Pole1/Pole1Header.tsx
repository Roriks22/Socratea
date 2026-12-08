import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/comptabilite/comptabilite-desktop.webp";
const heroSocialMobile = "/images/comptabilite/comptabilite-mobile.webp";

const Pole1Header = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialComptabilite}`}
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
            <span aria-current="page" className={`${styles.current} ${styles.currentCompta}`}>
              Comptabilité et pilotage
            </span>
          </nav>
          <h1 id="page-hero-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Comptabilité et pilotage
            <br />
            <span>Des chiffres fiables, au bon moment.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              SOCRATEA sécurise votre comptabilité, vos obligations fiscales et
              vos comptes annuels. Mais notre rôle ne s’arrête pas à produire
              des chiffres : nous vous aidons à les comprendre, à suivre votre
              activité plus régulièrement et à voir plus tôt ce qui mérite votre
              attention.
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
            width={790}
            height={440}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default Pole1Header;
