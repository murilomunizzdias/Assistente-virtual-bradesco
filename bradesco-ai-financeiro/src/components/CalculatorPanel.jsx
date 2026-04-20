import { useCalculator } from '../hooks/useCalculator'
import { CALC_MODES } from '../data/constants'
import styles from './CalculatorPanel.module.css'

export default function CalculatorPanel() {
  const { mode, changeMode, values, set, result, calculate } = useCalculator()

  return (
    <div className={styles.wrapper}>
      <p className={styles.subtitle}>
        Simulações educacionais para entender como produtos financeiros funcionam na prática.
      </p>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>🧮 Calculadora Financeira</h3>

        {/* Mode selector */}
        <div className={styles.modeBar}>
          {CALC_MODES.map(({ id, label }) => (
            <button
              key={id}
              className={`${styles.modeBtn} ${mode === id ? styles.active : ''}`}
              onClick={() => changeMode(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <div className={styles.fields}>
          {mode === 'juros' && (
            <>
              <input className={styles.input} placeholder="Capital inicial (R$)"   onChange={set('pv')}   />
              <input className={styles.input} placeholder="Taxa mensal (%)"         onChange={set('taxa')} />
              <input className={styles.input} placeholder="Período (meses)"         onChange={set('n')}    />
            </>
          )}
          {mode === 'parcela' && (
            <>
              <input className={styles.input} placeholder="Valor do empréstimo (R$)" onChange={set('pv2')}   />
              <input className={styles.input} placeholder="Taxa mensal (%)"           onChange={set('taxa2')} />
              <input className={styles.input} placeholder="Nº de parcelas"            onChange={set('n2')}   />
            </>
          )}
          {mode === 'cdb' && (
            <>
              <input className={styles.input} placeholder="Valor investido (R$)"   onChange={set('pv3')} />
              <input className={styles.input} placeholder="% do CDI (ex: 110)"     onChange={set('pct')} />
              <input className={styles.input} placeholder="Prazo (meses)"          onChange={set('n3')}  />
            </>
          )}
          <button className={styles.calcBtn} onClick={calculate}>
            Calcular
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className={styles.result}>
            <p className={styles.resultLabel}>Resultado</p>
            <p className={styles.resultValue}>{result.main}</p>
            <p className={styles.resultDetail}>{result.detail}</p>
          </div>
        )}

        <p className={styles.warning}>
          ⚠️ Simulação educacional. Valores reais variam conforme mercado e instituição.
        </p>
      </div>
    </div>
  )
}
