import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/main-desktop.webp";
const heroSocialMobile = "/images/main-mobile.webp";

const Header = () => {
  RevealOnScroll();

  return (
    <section className={`${styles.hero} ${styles.heroSocialMain}`} aria-labelledby="header-title">
      <div className={`${styles.container} ${styles.heroInner} ${styles.socialHero}`}>
        <div className={`${styles.heroContent}`}>
          <div className={`${styles.heroTag} ${styles.reveal} ${styles.reveal1}`}>
            <span className={`${styles.dot}`}></span>
            <span>Cabinet d'expertise comptable</span>
          </div>
          <h1 id="header-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Expert-comptable à Amiens.
            <span>Vos chiffres au service de vos décisions.</span>
          </h1>
          <h2 className={`${styles.reveal} ${styles.reveal3}`}>
            Vos chiffres ne doivent pas seulement être justes.
            <span>Ils doivent vous faire avancer.</span>
          </h2>
          <div className={`${styles.heroCtaGroup} ${styles.revealLeft}`}>
            <a
              href="https://www.cal.eu/socratea"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnPrimary}`}
            >
              Prendre rendez-vous
              <svg
                aria-hidden="true"
                className={`${styles.arrow}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <Link href="/methode/" className={`${styles.btn} ${styles.btnSecondary} ${styles.onDark}`}>
              Découvrir notre méthode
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
            width={1672}
            height={941}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default Header;
