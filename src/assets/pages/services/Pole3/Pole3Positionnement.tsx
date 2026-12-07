import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole3Positionnement = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pole3Positionnement}`}
      aria-labelledby="pole3-positionnement-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.prose}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal1}`}>Notre rôle</span>
          <h2 id="pole3-positionnement-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Un interlocuteur identifié pour vos sujets sociaux.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            La paie ne se résume pas à l’établissement d’un bulletin. Elle
            repose sur des informations fiables, des échéances bien suivies et
            des réponses claires lorsqu’une situation évolue.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            SOCRATEA centralise vos demandes, organise la transmission des
            variables et coordonne le suivi des bulletins et des déclarations
            sociales. Vous savez à qui vous adresser, ce qui est attendu et
            quels sujets nécessitent votre attention.
          </p>
          <blockquote className={`${styles.reveal} ${styles.reveal5}`}>
            Sur la paie, l’essentiel est de disposer des bonnes informations au
            bon moment et de savoir vers qui se tourner lorsqu’une question se
            pose.
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Pole3Positionnement;
