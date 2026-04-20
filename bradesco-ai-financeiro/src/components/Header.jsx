import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>🏦</div>
        <div>
          <div className={styles.logoText}>BradescoAI Financeiro</div>
          <div className={styles.logoSub}>Assistente de Educação Financeira</div>
        </div>
      </div>

      <div className={styles.badges}>
        <span className={`${styles.badge} ${styles.badgeAi}`}>GenAI</span>
        <span className={`${styles.badge} ${styles.badgeLive}`}>● Online</span>
      </div>
    </header>
  )
}
