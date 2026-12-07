import Image from "next/image";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const socratea = "/images/Socratea.webp";

const AproposSocratea = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.aproposSocratea}`}
      aria-labelledby="apropos-socratea-title"
    >
      <div className={`${styles.sectionSocratea}`}>
        <div className={`${styles.socrateaImage} ${styles.revealLeft}`}>
          <Image src={socratea} alt="Logo de SOCRATEA" width={1491} height={1055} />
        </div>
        <div className={`${styles.socrateaTexte}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal2}`}>Derrière SOCRATEA</span>
          <h2 id="apropos-socratea-title" className={`${styles.reveal} ${styles.reveal3}`}>
            Au fait, pourquoi SOCRATEA ?
          </h2>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            Non, SOCRATEA ne vient pas de Socrate. Vous n’aurez pas à préparer
            une dissertation avant de me contacter.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            Le nom est né bien loin des cabinets comptables, au Costa Rica,
            pendant mon voyage de noces. C’est là que j’ai découvert le Socratea
            exorrhiza, un arbre aux étonnantes racines aériennes.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            La légende raconte qu’il peut avancer en faisant pousser de
            nouvelles racines dans la direction qu’il souhaite prendre. Cette
            image ne m’a jamais vraiment quitté.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            D’abord parce qu’elle reste liée à un moment très personnel de ma
            vie. Mais surtout parce qu’elle exprime une conviction à laquelle je
            tiens profondément : avoir des racines ne signifie pas rester
            immobile.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            Nos racines racontent ce que nous sommes, ce que nous avons
            construit et ce qui nous rend solides. Elles ne doivent pas nous
            retenir. Elles doivent nous permettre d’avancer sans nous perdre.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            C’est ainsi que j’ai envie d’exercer mon métier : comprendre ce qui
            fait la force d’une entreprise, respecter son histoire et l’aider à
            construire la suite.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            SOCRATEA est né de ce souvenir et de cette conviction.
          </p>

          <blockquote className={`${styles.reveal} ${styles.reveal5}`}>
            Ancré dans l’expertise. En mouvement vers votre avenir.
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default AproposSocratea;
