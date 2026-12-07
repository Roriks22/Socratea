import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const MethodeEngagement = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.methodeEngagement}`}
      aria-labelledby="methode-engagement-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionEngagement} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow}`}>L'engagement réciproque</span>
          <h2 id="methode-engagement-title">
            Nos engagements ne tiennent <br />
            que si les vôtres sont tenus aussi.
          </h2>
          <p>
            Le respect de nos délais repose sur une collaboration équilibrée.
            Ces conditions ne sont pas un filtre commercial : elles découlent
            directement de notre mode de production. Les respecter, c'est se
            donner les moyens d'un accompagnement qui tienne la distance.
          </p>
        </div>
        <div className={`${styles.engagement} ${styles.reveal} ${styles.reveal2}`}>
          <div className={`${styles.engagementInner}`}>
            <div className={`${styles.engagementIntro}`}>
              <h3>Ce que nous attendons de vous</h3>
              <p>
                Quatre conditions simples, posées clairement dès le cadrage. Si
                un point pose question, nous préférons en parler tôt plutôt que
                de le constater plus tard.
              </p>
              <p>
                En contrepartie, nous nous engageons sur les délais de
                production et sur la qualité des restitutions.
              </p>
            </div>
            <ul className={`${styles.engagementList}`}>
              <li>
                <span className={`${styles.bullet}`}></span>
                <div>
                  <strong>Une collecte entièrement dématérialisée</strong>
                  <p>
                    Aucune transmission papier. Vos justificatifs arrivent par
                    les canaux convenus : plateforme, e-mail, connecteurs
                    bancaires. Cette condition est non négociable — elle
                    conditionne tout le reste.
                  </p>
                </div>
              </li>
              <li>
                <span className={`${styles.bullet}`}></span>
                <div>
                  <strong>Un calendrier de transmission respecté</strong>
                  <p>
                    Les délais de production dépendent directement du respect
                    des échéances. Ce calendrier est établi avec vous, pas
                    imposé — il tient compte de vos contraintes opérationnelles.
                  </p>
                </div>
              </li>
              <li>
                <span className={`${styles.bullet}`}></span>
                <div>
                  <strong>Un périmètre contractuel explicite</strong>
                  <p>
                    Ce qui est inclus, ce qui ne l'est pas : tout est défini dès
                    le départ, par écrit. Pas de surprise de facturation en
                    cours d'année, pas de malentendu sur l'étendue de la
                    mission.
                  </p>
                </div>
              </li>
              <li>
                <span className={`${styles.bullet}`}></span>
                <div>
                  <strong>Un minimum de discipline de gestion</strong>
                  <p>
                    Banques accessibles, facturation structurée, justificatifs
                    complets. Pas besoin d'un système parfait — d'un système
                    cohérent. Si votre organisation n'est pas encore à ce
                    niveau, nous pouvons vous aider à y arriver.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodeEngagement;
