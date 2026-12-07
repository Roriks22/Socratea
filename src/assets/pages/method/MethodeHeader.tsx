import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/methode/methode-desktop.webp";
const heroSocialMobile = "/images/methode/methode-mobile.webp";

const Methode = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialMethode}`}
      aria-labelledby="methode-title"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">Notre méthode</span>
          </nav>
          <h1 id="methode-title" className={`${styles.pageHeroH1} ${styles.reveal} ${styles.reveal2}`}>
            Une organisation claire, <br />
            <span>dès le départ.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Dès les premiers échanges, nous mettons en place avec vous une
              façon de travailler adaptée à votre entreprise : quoi transmettre,
              quand et par quel canal. Moins d’allers-retours, moins
              d’informations perdues, et des chiffres fiables quand vous en avez
              besoin.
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
            width={1921}
            height={819}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default Methode;
