import { NAV_ITEMS, FAQS } from '../data/constants'
import styles from './Sidebar.module.css'

export default function Sidebar({ activeTab, onTabChange, onQuickSend }) {
  return (
    <aside className={styles.sidebar}>
      {/* Navigation */}
      <div className={styles.section}>
        <p className={styles.sectionLabel}>Navegação</p>
        {NAV_ITEMS.map(({ id, icon, label }) => (
          <button
            key={id}
            className={`${styles.navBtn} ${activeTab === id ? styles.active : ''}`}
            onClick={() => onTabChange(id)}
          >
            <span className={styles.navIcon}>{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {/* FAQ shortcuts */}
      <div className={styles.section}>
        <p className={styles.sectionLabel}>Perguntas Rápidas</p>
        {FAQS.map(({ icon, q, prompt }) => (
          <button
            key={q}
            className={styles.navBtn}
            onClick={() => {
              onTabChange('chat')
              onQuickSend(prompt)
            }}
          >
            <span className={styles.navIcon}>{icon}</span>
            <span className={styles.navLabel}>{q}</span>
          </button>
        ))}
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        🎓 Projeto Final · Bradesco GenAI &amp; Dados · DIO
      </footer>
    </aside>
  )
}
