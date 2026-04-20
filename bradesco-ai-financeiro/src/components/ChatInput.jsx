import { useState, useRef } from 'react'
import { QUICK_PROMPTS } from '../data/constants'
import styles from './ChatInput.module.css'

export default function ChatInput({ onSend, loading }) {
  const [input, setInput] = useState('')
  const textareaRef = useRef(null)

  const handleSend = () => {
    if (!input.trim() || loading) return
    onSend(input)
    setInput('')
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={styles.inputBar}>
      {/* Quick prompt chips */}
      <div className={styles.quickBar}>
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            className={styles.chip}
            onClick={() => onSend(q)}
            disabled={loading}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Text input */}
      <div className={styles.inputWrap}>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          rows={1}
          placeholder="Pergunte sobre investimentos, produtos financeiros, cálculos..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={loading || !input.trim()}
          aria-label="Enviar mensagem"
        >
          ➤
        </button>
      </div>

      <p className={styles.disclaimer}>
        ⚠️ Este assistente é educacional e não constitui consultoria financeira.
        Consulte um profissional habilitado para decisões de investimento.
      </p>
    </div>
  )
}
