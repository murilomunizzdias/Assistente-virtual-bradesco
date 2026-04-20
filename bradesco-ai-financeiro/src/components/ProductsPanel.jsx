import { PRODUCTS } from '../data/constants'
import styles from './ProductsPanel.module.css'

export default function ProductsPanel() {
  return (
    <div className={styles.wrapper}>
      <p className={styles.subtitle}>
        Conheça os principais produtos financeiros e suas características.
      </p>

      <div className={styles.grid}>
        {PRODUCTS.map((product) => (
          <ProductCard key={product.name} {...product} />
        ))}
      </div>
    </div>
  )
}

function ProductCard({ name, tag, desc, features }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardName}>{name}</h3>
        <span className={styles.cardTag}>{tag}</span>
      </div>
      <p className={styles.cardDesc}>{desc}</p>
      <div className={styles.features}>
        {features.map((f) => (
          <span className={styles.pill} key={f}>{f}</span>
        ))}
      </div>
    </div>
  )
}
