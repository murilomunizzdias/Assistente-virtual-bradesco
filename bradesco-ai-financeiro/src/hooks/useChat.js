import { useState, useCallback } from 'react'
import { ANTHROPIC_MODEL, SYSTEM_PROMPT } from '../data/constants'

/**
 * useChat
 * Manages conversation state and Anthropic API calls.
 */
export function useChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Olá! 👋 Sou o **BradescoAI Financeiro**, seu assistente de educação e produtos financeiros.\n\nPosso te ajudar com:\n- 📚 Explicações sobre investimentos e produtos financeiros\n- 🧮 Simulações e cálculos demonstrativos\n- 💡 Dicas de educação financeira\n- ❓ Dúvidas sobre como o sistema financeiro funciona\n\nComo posso te ajudar hoje?',
      time: new Date(),
    },
  ])
  const [loading, setLoading] = useState(false)

  const sendMessage = useCallback(
    async (text) => {
      const userText = text.trim()
      if (!userText || loading) return

      const userMsg = { role: 'user', content: userText, time: new Date() }
      const nextMessages = [...messages, userMsg]
      setMessages(nextMessages)
      setLoading(true)

      // Build API history (role + content only)
      const history = nextMessages.map(({ role, content }) => ({ role, content }))

      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: ANTHROPIC_MODEL,
            max_tokens: 1000,
            system: SYSTEM_PROMPT,
            messages: history,
          }),
        })

        const data = await res.json()
        const reply =
          data.content?.find((b) => b.type === 'text')?.text ??
          'Desculpe, não consegui processar sua mensagem agora. Tente novamente em instantes.'

        setMessages((prev) => [...prev, { role: 'assistant', content: reply, time: new Date() }])
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: '⚠️ Erro de conexão. Verifique sua internet e tente novamente.',
            time: new Date(),
          },
        ])
      } finally {
        setLoading(false)
      }
    },
    [messages, loading],
  )

  return { messages, loading, sendMessage }
}
