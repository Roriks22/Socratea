import Image from "next/image";
import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";
const flashMensuel = "/images/flash-mensuel.webp";
const analysePonctuelle = "/images/analyse-ponctuelle.webp";
const comptesAnnuels = "/images/comptes-annuels.webp";
const situationTrimestrielle = "/images/situation-trimestrielle.webp";

const Livrables = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pole1Livrables}`}
      aria-labelledby="pole1-livrables-title"
    >
      <div className={`${styles.container} ${styles.livrablesDeroulement}`}>
        <div className={`${styles.livrablesHeader} ${styles.reveal} ${styles.reveal1}`}>
          <span>Votre suivi</span>
          <h2 id="pole1-livrables-title">
            Des chiffres utiles,
            <br />
            au bon moment.
          </h2>
          <p>
            SOCRATEA ne se limite pas à établir vos comptes une fois par an.
            Selon les besoins de votre entreprise, vous disposez de restitutions
            régulières pour suivre votre activité, comprendre vos résultats et
            repérer les points qui méritent votre attention.
          </p>
        </div>
        <div className={`${styles.livrablesFooter}`}>
          <div className={`${styles.livrablesLeft}`}>
            <div className={`${styles.livrablesClients} ${styles.reveal} ${styles.reveal2}`}>
              <div className={`${styles.livrablesSpan}`}>
                <Image
                  src={flashMensuel}
                  alt="Flash mensuel de pilotage financier"
                  loading="lazy" width={1700} height={420} />
              </div>
              <div className={`${styles.livrablesText}`}>
                <p>
                  Trésorerie, marge, activité, principaux écarts : retrouvez
                  rapidement les indicateurs essentiels pour savoir où vous en
                  êtes. Le Flash J+5 peut être mis en place lorsque vos
                  informations sont transmises de manière complète et dans les
                  délais convenus. Il est construit avec vous, autour des
                  indicateurs qui comptent vraiment pour votre entreprise.
                </p>
              </div>
            </div>
            <div className={`${styles.livrablesClients} ${styles.reveal} ${styles.reveal3}`}>
              <div className={`${styles.livrablesSpan}`}>
                <Image
                  src={situationTrimestrielle}
                  alt="Présentation de la situation comptable trimestrielle de l'entreprise"
                  loading="lazy" width={1700} height={420} />
              </div>
              <div className={`${styles.livrablesText}`}>
                <p>
                  Lorsque votre entreprise a besoin d’un point d’étape plus
                  approfondi, une situation comptable trimestrielle peut être
                  arrêtée, contrôlée et commentée. Vous mesurez ainsi votre
                  progression et ajustez vos priorités sur une base plus fiable.
                </p>
              </div>
            </div>
            <div className={`${styles.livrablesClients} ${styles.reveal} ${styles.reveal4}`}>
              <div className={`${styles.livrablesSpan}`}>
                <Image
                  src={comptesAnnuels}
                  alt="Présentation des comptes annuels de l'entreprise"
                  loading="lazy" width={1700} height={420} />
              </div>
              <div className={`${styles.livrablesText}`}>
                <p>
                  Vos comptes annuels sont établis dans le respect de vos
                  obligations, mais aussi expliqués. Vous comprenez les
                  principaux événements de l’exercice, leurs conséquences et les
                  points à anticiper pour la suite.
                </p>
              </div>
            </div>
            <div className={`${styles.livrablesClients} ${styles.reveal} ${styles.reveal5}`}>
              <div className={`${styles.livrablesSpan}`}>
                <Image
                  src={analysePonctuelle}
                  alt="Présentation des analyses ponctuelles de l'entreprise"
                  loading="lazy" width={1700} height={420} />
              </div>
              <div className={`${styles.livrablesText}`}>
                <p>
                  Investissement, recrutement, évolution de la marge, besoin de
                  trésorerie, prévisionnel ou comparaison de scénarios :
                  lorsqu’une décision importante se présente, SOCRATEA vous aide
                  à en mesurer les conséquences et à choisir l’option la plus
                  adaptée.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Livrables;
