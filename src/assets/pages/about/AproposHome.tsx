import Image from "next/image";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const julienimage = "/images/Page_a_propos_fondateur.webp";

const AproposHome = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.aprpsHome}`} aria-labelledby="apropos-home-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.aboutInner}`}>
          <div className={`${styles.aboutPortrait} ${styles.revealLeft}`}>
            <Image
              src={julienimage}
              alt="Julien Jacquesson, expert-comptable fondateur de SOCRATEA" width={1120} height={1400} />
          </div>
          <div className={`${styles.aboutContent}`}>
            <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal2}`}>Le fondateur</span>
            <h2 id="apropos-home-title" className={`${styles.reveal} ${styles.reveal3}`}>
              Un parcours, une conviction.
            </h2>
            <p className={`${styles.aprps1} ${styles.reveal} ${styles.reveal4}`}>
              « J’ai vu les chiffres des deux côtés : celui de l’auditeur qui
              vérifie, et celui du directeur financier qui décide avec. C’est ce
              double regard que j’apporte à mes clients. »
            </p>
            <p className={`${styles.aprps2} ${styles.reveal} ${styles.reveal5}`}>
              J’ai d’abord exercé pendant sept ans en cabinet d’audit,
              principalement sur des missions de commissariat aux comptes et
              d’accompagnement de PME. J’ai ensuite rejoint un groupe de onze
              établissements comme directeur administratif et financier, avec
              pour mission de structurer la fonction financière, d’accompagner
              les équipes et d’éclairer les décisions de la direction générale.
            </p>
            <p className={`${styles.aprps3} ${styles.reveal} ${styles.reveal5}`}>
              Ce double parcours m’a appris à concilier deux exigences : la
              fiabilité de l’information financière et son utilité réelle pour
              le dirigeant. C’est de cette double expérience qu’est né SOCRATEA.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AproposHome;
