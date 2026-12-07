import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole4Sens = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.pole4Sens}`} aria-labelledby="pole4-sens-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.prose}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal1}`}>Un suivi coordonné</span>
          <h2 id="pole4-sens-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Un même point de repère, même lorsque plusieurs experts
            interviennent.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Les décisions importantes dépassent souvent un seul cadre. Une
            réorganisation, une entrée d’associé ou une transmission peut avoir
            des conséquences juridiques, fiscales, financières et
            opérationnelles.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            SOCRATEA vous aide à relier ces dimensions, à préparer les
            informations utiles et à coordonner les échanges avec vos autres
            conseils. Vous évitez les redites, les ruptures d’information et les
            décisions prises sans vision d’ensemble.
          </p>
          <blockquote className={`${styles.reveal} ${styles.reveal5}`}>
            Vous gardez un interlocuteur qui connaît votre entreprise et veille
            à la cohérence de l’ensemble.
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Pole4Sens;
