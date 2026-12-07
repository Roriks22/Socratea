import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const heroSocialDesktop = "/images/Page_contact_carte_julien.webp";
const heroSocialMobile = "/images/Page_contact_carte_julien.webp";

const ContactHeader = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pageHero} ${styles.pageHeroSocialContact}`}
      aria-labelledby="contact-title"
    >
      <div className={`${styles.container} ${styles.pageHeroInner} ${styles.socialHero}`}>
        <div className={`${styles.socialHeroCopy}`}>
          <nav className={`${styles.breadcrumb} ${styles.reveal} ${styles.reveal1}`} aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span className={`${styles.sep}`}>/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1 id="contact-title" className={`${styles.pageHeroH1} ${styles.reveal} ${styles.reveal2}`}>
            30 minutes
            <br />
            <span>pour faire connaissance.</span>
          </h1>
          <div className={`${styles.pageHeroLead} ${styles.reveal} ${styles.reveal3}`}>
            <p>
              Ce premier échange, sans engagement, nous permet de comprendre
              votre activité, votre organisation et ce que vous attendez de
              votre expert-comptable. De votre côté, vous découvrez l’approche
              SOCRATEA et pouvez vérifier qu’elle correspond à ce que vous
              recherchez. Si ce n’est pas le cas, nous vous le dirons et nous
              vous orienterons si nous le pouvons.
            </p>
          </div>
        </div>
        <div className={`${styles.photoHeroVisual} ${styles.revealRight}`}>
          <div className={`${styles.contactCard}`}>
            <picture className={`${styles.socialHeroVisual}`}>
              <source media="(max-width: 900px)" srcSet={heroSocialMobile} />

              <Image
                src={heroSocialDesktop}
                alt="Julien Jacquesson, expert-comptable fondateur de SOCRATEA"
                width={1120}
                height={1400}
                priority
                decoding="async"
                draggable="false" />
            </picture>
            <div className={`${styles.texteContactJulien}`}>
              <h2>Julien Jacquesson</h2>
              <h3>Expert-comptable</h3>
              <div className={`${styles.heroTag}`}>
                <span className={`${styles.dot}`}></span>
                <span>échange sans engagement</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHeader;
