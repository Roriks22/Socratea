import Image from "next/image";
const julienImage = "/images/Accueil_a_propos.webp";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const Apropos = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.aPropos}`} aria-labelledby="apropos-main-title">
      <div className={`${styles.container} ${styles.apropos}`}>
        <div className={`${styles.aproposLeft} ${styles.revealLeft}`}>
          <Image
            src={julienImage}
            alt="Julien Jacquesson, expert-comptable fondateur de SOCRATEA"
            loading="lazy" width={1102} height={1124} />
        </div>
        <div className={`${styles.aproposRight}`}>
          <span className={`${styles.reveal} ${styles.reveal2}`}>À propos</span>
          <h2 id="apropos-main-title" className={`${styles.reveal} ${styles.reveal3}`}>
            Julien Jacquesson, expert-comptable
          </h2>
          <p className={`${styles.texte1} ${styles.reveal} ${styles.reveal4}`}>
            « J’ai vu les chiffres des deux côtés : celui de l’auditeur qui
            vérifie, et celui du directeur financier qui décide avec. C’est ce
            double regard que j’apporte à mes clients. »
          </p>
          <p className={`${styles.texte2} ${styles.reveal} ${styles.reveal4}`}>
            Quatorze années d’expérience partagées entre l’audit en cabinet et
            la direction administrative et financière d’un groupe multi-sites.
            Un parcours qui associe la rigueur du contrôle à une connaissance
            concrète des enjeux de l’entreprise : piloter l’activité, organiser
            les équipes, faire évoluer les outils et décider avec une
            information fiable. <br />
            C’est de cette double expérience qu’est né SOCRATEA.
          </p>
          <div className={`${styles.btnParcours} ${styles.revealLeft}`}>
            <Link href="/apropos/" className={`${styles.btnClickParcours}`}>
              Découvrir son parcours
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Apropos;
