import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/cabinets/cabinets-desktop.webp";
const heroSocialMobile = "/images/cabinets/cabinets-mobile.webp";

const CabinetsHeader = () => {
  RevealOnScroll();

  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialCabinets}`}
      aria-labelledby="page-hero-title"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">Pour les cabinets</span>
          </nav>
          <h1 id="page-hero-title" className={`${styles.pageHeroH1} ${styles.reveal} ${styles.reveal2}`}>
            Une expertise complémentaire, <br />
            <span>quand vous en avez besoin.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Un dossier demande un regard particulier ? Votre organisation vous
              fait perdre du temps ? SOCRATEA peut intervenir à vos côtés sur
              une mission définie ou concevoir une solution adaptée au
              fonctionnement de votre cabinet. <br />
              Vous restez maître de la mission et de la relation avec votre
              client. Nous apportons la compétence complémentaire.
            </p>
          </div>
          <div className={`${styles.heroCtaGroup} ${styles.revealLeft}`}>
            <Link href="/contact/" className={`${styles.btn} ${styles.btnPrimary}`}>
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
            width={1536}
            height={1024}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default CabinetsHeader;
