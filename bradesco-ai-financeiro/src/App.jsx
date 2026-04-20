import { useState } from 'react'
import { useChat } from './hooks/useChat'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import TabBar from './components/TabBar'
import ChatPanel from './components/ChatPanel'
import CalculatorPanel from './components/CalculatorPanel'
import ProductsPanel from './components/ProductsPanel'
import styles from './App.module.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('chat')
  const { messages, loading, sendMessage } = useChat()

  const handleQuickSend = (prompt) => {
    setActiveTab('chat')
    sendMessage(prompt)
  }

  return (
    <div className={styles.app}>
      <Header />

      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onQuickSend={handleQuickSend}
      />

      <main className={styles.main}>
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

        <div className={styles.content}>
          {activeTab === 'chat' && (
            <ChatPanel
              messages={messages}
              loading={loading}
              onSend={sendMessage}
            />
          )}
          {activeTab === 'calc' && <CalculatorPanel />}
          {activeTab === 'products' && <ProductsPanel />}
        </div>
      </main>
    </div>
  )
}
