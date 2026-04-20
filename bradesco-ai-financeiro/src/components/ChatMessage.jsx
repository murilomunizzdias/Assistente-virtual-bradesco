import { renderMarkdown, formatTime } from '../utils/format'
import styles from './ChatMessage.module.css'

export default function ChatMessage({ role, content, time }) {
  const isUser = role === 'user'

  return (
    <div className={`${styles.msg} ${isUser ? styles.user : ''}`}>
      <div className={`${styles.avatar} ${isUser ? styles.avatarUser : styles.avatarAi}`}>
        {isUser ? '👤' : '🤖'}
      </div>

      <div>
        <div
          className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleAi}`}
          dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
        <p className={styles.time}>{formatTime(time)}</p>
      </div>
    </div>
  )
}
