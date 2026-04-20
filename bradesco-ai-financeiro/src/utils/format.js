/**
 * Formats a Date to HH:MM (pt-BR)
 */
export function formatTime(date) {
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

/**
 * Converts markdown-lite syntax inside chat bubbles to HTML.
 * Supports: **bold**, *highlight*, `code`, and newlines.
 */
export function renderMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g,     '<em>$1</em>')
    .replace(/`(.*?)`/g,       '<code>$1</code>')
    .replace(/\n/g,            '<br />')
}
