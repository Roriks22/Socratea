import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/automatisation/automatisation-desktop.webp";
const heroSocialMobile = "/images/automatisation/automatisation-mobile.webp";

const Pole2Header = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialAutomatisation}`}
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
            <span aria-current="page" className={`${styles.current} ${styles.currentAuto}`}>
              Automatisation et structuration des flux
            </span>
          </nav>
          <h1 id="page-hero-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Automatisation et structuration des flux <br />
            <span>Des outils adaptés à votre façon de travailler.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Nous partons de votre organisation, de vos outils et de ce qui
              vous fait perdre du temps. SOCRATEA simplifie les circuits
              d’information, automatise les tâches répétitives, connecte vos
              outils lorsque cela est utile et peut développer des applications
              adaptées à vos besoins. L’objectif : des processus plus fluides,
              des données plus fiables et une organisation capable d’évoluer
              avec votre entreprise.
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
            width={820}
            height={365}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default Pole2Header;
