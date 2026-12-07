import styles from "../styles/StyleAliases.module.scss";
const LivrableWireframe = () => {
  return (
    <div className={`${styles.dashboardMockup}`}>

  <div className={`${styles.dashboardLabel}`}>
    FORMAT-TYPE — FLASH MENSUEL
  </div>

  <div className={`${styles.dashboardHeader}`}>

    <div className={`${styles.headerLeft}`}>
      <div className={`${styles.line} ${styles.dark} ${styles.w70} ${styles.h12}`}></div>
      <div className={`${styles.line} ${styles.w40}`}></div>
    </div>

    <div className={`${styles.headerRight}`}>
      <div className={`${styles.line} ${styles.w30}`}></div>
      <div className={`${styles.line} ${styles.blue} ${styles.w50}`}></div>
    </div>

  </div>

  <div className={`${styles.statsGrid}`}>

    <div className={`${styles.statCard}`}>
      <div className={`${styles.line} ${styles.w60}`}></div>
      <div className={`${styles.line} ${styles.dark} ${styles.h18}`}></div>
      <div className={`${styles.line} ${styles.green} ${styles.w30} ${styles.h6}`}></div>
    </div>

    <div className={`${styles.statCard}`}>
      <div className={`${styles.line} ${styles.w60}`}></div>
      <div className={`${styles.line} ${styles.dark} ${styles.h18}`}></div>
      <div className={`${styles.line} ${styles.green} ${styles.w30} ${styles.h6}`}></div>
    </div>

    <div className={`${styles.statCard}`}>
      <div className={`${styles.line} ${styles.w60}`}></div>
      <div className={`${styles.line} ${styles.dark} ${styles.h18}`}></div>
      <div className={`${styles.line} ${styles.blue} ${styles.w30} ${styles.h6}`}></div>
    </div>

    <div className={`${styles.statCard}`}>
      <div className={`${styles.line} ${styles.w60}`}></div>
      <div className={`${styles.line} ${styles.dark} ${styles.h18}`}></div>
      <div className={`${styles.line} ${styles.red} ${styles.w30} ${styles.h6}`}></div>
    </div>

  </div>

  <div className={`${styles.chartSection}`}>

    <div className={`${styles.line} ${styles.w40} ${styles.mb12}`}></div>

    <div className={`${styles.chartContainer}`}>

      <svg viewBox="0 0 500 120" preserveAspectRatio="none">

        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2F80ED" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2F80ED" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M0,95 
          L40,88 
          L80,90 
          L120,74 
          L160,76 
          L200,60 
          L240,63 
          L280,48 
          L320,52 
          L360,35 
          L400,38 
          L440,22 
          L500,12 
          L500,120 
          L0,120 Z"
          fill="url(#chartGradient)"
        />

        <path
          d="M0,95 
          L40,88 
          L80,90 
          L120,74 
          L160,76 
          L200,60 
          L240,63 
          L280,48 
          L320,52 
          L360,35 
          L400,38 
          L440,22 
          L500,12"
          fill="none"
          stroke="#2F80ED"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

      </svg>

    </div>

  </div>

  <div className={`${styles.bottomLines}`}>
    <div className={`${styles.line} ${styles.w80}`}></div>
    <div className={`${styles.line} ${styles.w60}`}></div>
  </div>
  <p className={`${styles.texteSchema}`}>représentation schématique - exemple client à fournir</p>
</div>
  );
};

export default LivrableWireframe;