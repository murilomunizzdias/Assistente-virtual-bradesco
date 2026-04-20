import { NAV_ITEMS } from '../data/constants'
import styles from './TabBar.module.css'

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <div className={styles.tabBar}>
      {NAV_ITEMS.map(({ id, icon, label }) => (
        <button
          key={id}
          className={`${styles.tab} ${activeTab === id ? styles.active : ''}`}
          onClick={() => onTabChange(id)}
        >
          {icon} {label}
        </button>
      ))}
    </div>
  )
}
