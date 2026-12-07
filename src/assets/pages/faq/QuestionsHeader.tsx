import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/faq/faq-desktop.webp";
const heroSocialMobile = "/images/faq/faq-mobile.webp";

const QuestionsHeader = () => {
  RevealOnScroll();

  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroFaq}`}
      aria-label="Questions fréquentes"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">Questions fréquentes</span>
          </nav>
          <h1 className={`${styles.pageHeroH1} ${styles.reveal} ${styles.reveal2}`}>
            Quelques réponses <br />
            <span>avant notre premier échange.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Changer de cabinet, revoir son organisation ou confier de nouveaux
              sujets soulève forcément des questions. Voici les réponses aux
              plus fréquentes. Et si la vôtre n’y figure pas, nous en parlerons
              simplement ensemble.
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
            width={850}
            height={764}
            priority
            decoding="async"
            draggable="false" />
        </picture>
      </div>
    </section>
  );
};

export default QuestionsHeader;
