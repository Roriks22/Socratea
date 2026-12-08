import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/social%20%26%20paie/social-desktop.webp";
const heroSocialMobile = "/images/social%20%26%20paie/social-mobile.webp";

const Pole3Header = () => {
  RevealOnScroll();

  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialPaie}`}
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

            <span className={`${styles.current} ${styles.currentSocial}`} aria-current="page">
              Social et paie
            </span>
          </nav>

          <h1 id="page-hero-title" className={`${styles.pole03} ${styles.reveal} ${styles.reveal2}`}>
            Social et paie
            <span>Une gestion claire, des échéances maîtrisées.</span>
          </h1>

          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              La paie engage votre relation avec vos salariés et ne laisse pas
              de place à l’improvisation. SOCRATEA organise la collecte des
              variables, suit les échéances et coordonne les travaux nécessaires
              à l’établissement des bulletins et des déclarations sociales. Vous
              gardez un interlocuteur identifié pour comprendre les points
              importants, anticiper les situations sensibles et prendre les
              bonnes décisions.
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

export default Pole3Header;
