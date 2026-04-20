import { useState } from 'react'
import { CDI_RATE_AA } from '../data/constants'

/**
 * useCalculator
 * Financial calculation logic separated from UI.
 */
export function useCalculator() {
  const [mode, setMode] = useState('juros')
  const [values, setValues] = useState({})
  const [result, setResult] = useState(null)

  const set = (key) => (e) =>
    setValues((prev) => ({ ...prev, [key]: e.target.value }))

  const changeMode = (m) => {
    setMode(m)
    setResult(null)
  }

  // ── Compound interest ────────────────────────────────────────────────────
  const calcJuros = () => {
    const pv   = parseFloat(values.pv   || 0)
    const taxa = parseFloat(values.taxa || 0) / 100
    const n    = parseInt(values.n      || 0)
    if (!pv || !taxa || !n) return

    const fv     = pv * Math.pow(1 + taxa, n)
    const juros  = fv - pv

    setResult({
      main:   brl(fv),
      detail: `Juros acumulados: ${brl(juros)} · Rendimento total: ${pct((juros / pv) * 100)}`,
    })
  }

  // ── Loan installment (PRICE table) ───────────────────────────────────────
  const calcParcela = () => {
    const pv   = parseFloat(values.pv2   || 0)
    const taxa = parseFloat(values.taxa2 || 0) / 100
    const n    = parseInt(values.n2      || 0)
    if (!pv || !taxa || !n) return

    const pmt   = pv * (taxa * Math.pow(1 + taxa, n)) / (Math.pow(1 + taxa, n) - 1)
    const total = pmt * n

    setResult({
      main:   `${brl(pmt)}/mês`,
      detail: `Total pago: ${brl(total)} · Juros totais: ${brl(total - pv)}`,
    })
  }

  // ── CDB simulation with progressive IR ──────────────────────────────────
  const calcCDB = () => {
    const pv  = parseFloat(values.pv3 || 0)
    const pct_cdi = parseFloat(values.pct  || 100) / 100
    const n   = parseInt(values.n3   || 12)
    if (!pv || !n) return

    const taxa  = CDI_RATE_AA * pct_cdi
    const fv    = pv * Math.pow(1 + taxa, n / 12)
    const bruto = fv - pv
    const irRate = n <= 6 ? 0.225 : n <= 12 ? 0.2 : n <= 24 ? 0.175 : 0.15
    const ir    = bruto * irRate
    const liq   = bruto - ir

    setResult({
      main:   brl(pv + liq),
      detail: `Rendimento líquido: ${brl(liq)} · IR (${(irRate * 100).toFixed(1)}%): ${brl(ir)}`,
    })
  }

  const calculate = () => {
    if (mode === 'juros')   calcJuros()
    if (mode === 'parcela') calcParcela()
    if (mode === 'cdb')     calcCDB()
  }

  return { mode, changeMode, values, set, result, calculate }
}

// ── Helpers ─────────────────────────────────────────────────────────────────
function brl(n) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function pct(n) {
  return n.toFixed(2) + '%'
}
