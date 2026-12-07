import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole1Home = () => {
  RevealOnScroll();

  return (
    <section className={`${styles.pole1Home}`} aria-labelledby="pole1-home-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionHeaderPole1} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow} ${styles.spanPole1}`}>
            Le socle comptable et fiscal
          </span>
          <h2 id="pole1-home-title">
            Une comptabilité fiable, <br />
            adaptée à votre organisation.
          </h2>
          <p>
            Que la comptabilité soit produite par SOCRATEA, tenue en partie par
            vos équipes ou organisée entre les deux, notre intervention s’adapte
            à votre fonctionnement. L’objectif reste le même : disposer d’une
            information cohérente, respecter vos échéances et sécuriser vos
            comptes.
          </p>
        </div>
        <ul className={`${styles.featureList} ${styles.reveal} ${styles.reveal2}`}>
          <li>
            <span className={`${styles.featNum}`}>01</span>
            <div>
              <strong>Produire ou réviser votre comptabilité</strong>
              <p>
                Selon votre organisation, nous prenons en charge la production
                comptable, révisons les travaux réalisés par vos équipes ou
                intervenons sur un périmètre défini. Les contrôles sont adaptés
                à la mission et aux zones de risque de votre entreprise.
              </p>
            </div>
          </li>
          <li>
            <span className={`${styles.featNum}`}>02</span>
            <div>
              <strong>Sécuriser vos obligations fiscales</strong>
              <p>
                TVA, impôt sur les sociétés, CFE, CVAE ou autres déclarations
                applicables : nous préparons, contrôlons et suivons vos
                échéances fiscales. Vous savez ce qui doit être transmis, ce qui
                a été réalisé et ce qui reste à anticiper.
              </p>
            </div>
          </li>
          <li>
            <span className={`${styles.featNum}`}>03</span>
            <div>
              <strong>Établir et expliquer vos comptes annuels</strong>
              <p>
                Les comptes annuels, la liasse fiscale et les annexes sont
                établis avec précision. Toutefois, notre accompagnement ne se
                limite pas à ces documents : nous analysons avec vous les faits
                marquants de l’exercice, les points de vigilance et les éléments
                à anticiper pour la suite.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Pole1Home;
