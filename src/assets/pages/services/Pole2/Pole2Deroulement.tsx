import Image from "next/image";
import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";
const automatiser = "/images/Automatiser.webp";
const centraliser = "/images/Centraliser.webp";
const developper = "/images/Developper.webp";
const connecter = "/images/Connecter.webp";

const Pole2Deroulement = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pole2Deroulement}`}
      aria-labelledby="pole2-deroulement-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionHeaderPole2} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow} ${styles.spanPole2}`}>Quelques exemples concrets</span>
          <h2 id="pole2-deroulement-title">
            Des solutions concrètes, <br />à partir de vos irritants.
          </h2>
          <p>
            Chaque entreprise a ses propres outils, ses habitudes et ses points
            de friction. Les exemples ci-dessous donnent un aperçu des solutions
            que nous pouvons mettre en place. La réponse dépend toujours de
            votre organisation, du besoin rencontré et du gain réellement
            attendu.
          </p>
        </div>
        <ul className={`${styles.featureList} ${styles.reveal} ${styles.reveal2}`}>
          <li>
            <div className={`${styles.leftFeat}`}>
              <span className={`${styles.featNum}`}>01</span>
              <Image
                src={centraliser}
                alt="Illustration de la centralisation des documents et des demandes" width={768} height={768} />
            </div>
            <div>
              <strong>Centraliser les documents et les demandes</strong>
              <p>
                Factures, notes de frais, demandes d’achat ou pièces
                administratives : nous pouvons organiser leur collecte, extraire
                les informations utiles et mettre en place des circuits de
                validation plus simples.
              </p>
            </div>
          </li>
          <li>
            <div className={`${styles.leftFeat}`}>
              <span className={`${styles.featNum}`}>02</span>
              <Image
                src={connecter}
                alt="Illustration de la connexion des données entre les outils" width={768} height={768} />
            </div>
            <div>
              <strong>Faire circuler les données entre vos outils</strong>
              <p>
                Logiciel métier, facturation, caisse, CRM, e-commerce ou
                comptabilité : nous connectons les outils lorsque cela est
                pertinent, afin de limiter les doubles saisies, les fichiers
                intermédiaires et les écarts entre les systèmes.
              </p>
            </div>
          </li>
          <li>
            <div className={`${styles.leftFeat}`}>
              <span className={`${styles.featNum}`}>03</span>
              <Image
                src={automatiser}
                alt="Illustration de l'automatisation des tâches répétitives" width={768} height={768} />
            </div>
            <div>
              <strong>Automatiser les tâches répétitives</strong>
              <p>
                Contrôles, rapprochements, relances, préparation de fichiers ou
                mises à jour récurrentes : les traitements simples peuvent être
                automatisés pour laisser davantage de temps aux vérifications,
                aux exceptions et à l’analyse.
              </p>
            </div>
          </li>
          <li>
            <div className={`${styles.leftFeat}`}>
              <span className={`${styles.featNum}`}>04</span>
              <Image
                src={developper}
                alt="Illustration du développement d'une application adaptée" width={768} height={768} />
            </div>
            <div>
              <strong>Développer une application adaptée</strong>
              <p>
                Lorsque les outils existants ne répondent pas correctement à un
                besoin précis, SOCRATEA peut développer une application adaptée
                à votre fonctionnement : collecte d’informations, validation,
                suivi d’un processus, contrôle ou restitution.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Pole2Deroulement;
