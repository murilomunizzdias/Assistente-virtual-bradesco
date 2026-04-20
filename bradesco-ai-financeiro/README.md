# 🏦 BradescoAI Financeiro

> Projeto Final — Bradesco GenAI & Dados · DIO

Assistente financeiro inteligente com IA generativa, construído com **React + Vite** e integrado à API da Anthropic (Claude).

---

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar em desenvolvimento
```bash
npm run dev
```

Acesse: [http://localhost:5173](http://localhost:5173)

### 3. Build para produção
```bash
npm run build
npm run preview
```

---

## 📁 Estrutura do projeto

```
bradesco-ai-financeiro/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx / .module.css        # Cabeçalho com logo e badges
│   │   ├── Sidebar.jsx / .module.css       # Navegação lateral + FAQs
│   │   ├── TabBar.jsx / .module.css        # Abas (Chat / Calculadora / Produtos)
│   │   ├── ChatPanel.jsx / .module.css     # Container do chat
│   │   ├── ChatMessage.jsx / .module.css   # Bolha de mensagem individual
│   │   ├── ChatInput.jsx / .module.css     # Área de digitação + chips rápidos
│   │   ├── TypingIndicator.jsx / .module.css # Animação de "digitando..."
│   │   ├── CalculatorPanel.jsx / .module.css # Calculadoras financeiras
│   │   └── ProductsPanel.jsx / .module.css   # Catálogo de produtos
│   ├── data/
│   │   └── constants.js    # Dados estáticos, system prompt, listas
│   ├── hooks/
│   │   ├── useChat.js       # Estado do chat + chamada à API Anthropic
│   │   └── useCalculator.js # Lógica dos cálculos financeiros
│   ├── utils/
│   │   └── format.js        # Formatação de hora e markdown simples
│   ├── styles/
│   │   └── global.css       # Reset, variáveis CSS, animações globais
│   ├── App.jsx              # Componente raiz + roteamento de abas
│   ├── App.module.css
│   └── main.jsx             # Entry point React
├── index.html
├── vite.config.js
└── package.json
```

---

## ✨ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 💬 **Chat com IA** | Conversa contextualizada via Claude (Anthropic) |
| 🧠 **Memória de contexto** | Histórico completo enviado a cada requisição |
| 🧮 **Calculadoras** | Juros compostos, parcela PRICE, simulação CDB |
| 📦 **Catálogo de produtos** | 6 produtos com características e features |
| ⚡ **Quick prompts** | Chips de perguntas frequentes |
| 📱 **Responsivo** | Sidebar oculta em mobile, navegação por abas |

---

## 🛠️ Tecnologias

- **React 18** — UI declarativa com hooks
- **Vite** — Build tool ultrarrápida
- **CSS Modules** — Estilos escopados por componente
- **Anthropic API** — Claude como motor de IA generativa
- **Google Fonts** — Syne + DM Sans

---

## ⚠️ Aviso

Este projeto é **educacional**. As simulações e informações financeiras fornecidas pelo assistente **não constituem consultoria financeira**. Consulte um profissional habilitado (CFP, assessor de investimentos) para decisões reais.

---

## 👤 Autor

Desenvolvido como Projeto Final da trilha **Bradesco GenAI & Dados** na plataforma DIO.
