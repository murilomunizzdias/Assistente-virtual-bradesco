<div align="center">

<img src="https://img.shields.io/badge/Bradesco-GenAI%20%26%20Dados-cc0000?style=for-the-badge" />
<img src="https://img.shields.io/badge/DIO-Projeto%20Final-0066cc?style=for-the-badge" />
<img src="https://img.shields.io/badge/Status-Conclu%C3%ADdo-34d399?style=for-the-badge" />

<br /><br />

```
██████╗ ██████╗  █████╗ ██████╗ ███████╗███████╗ ██████╗ ██████╗      █████╗ ██╗
██╔══██╗██╔══██╗██╔══██╗██╔══██╗██╔════╝██╔════╝██╔════╝██╔═══██╗    ██╔══██╗██║
██████╔╝██████╔╝███████║██║  ██║█████╗  ███████╗██║     ██║   ██║    ███████║██║
██╔══██╗██╔══██╗██╔══██║██║  ██║██╔══╝  ╚════██║██║     ██║   ██║    ██╔══██║██║
██████╔╝██║  ██║██║  ██║██████╔╝███████╗███████║╚██████╗╚██████╔╝    ██║  ██║██║
╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚══════╝╚══════╝ ╚═════╝ ╚═════╝     ╚═╝  ╚═╝╚═╝
```

### 🏦 Assistente Financeiro com IA Generativa

*Projeto Final da trilha Bradesco GenAI & Dados — DIO*

<br />

[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite)](https://vitejs.dev)
[![Claude API](https://img.shields.io/badge/Claude-Sonnet-cc785c?style=flat-square)](https://anthropic.com)
[![CSS Modules](https://img.shields.io/badge/CSS-Modules-264de4?style=flat-square&logo=css3)](https://github.com/css-modules/css-modules)
[![License](https://img.shields.io/badge/Licen%C3%A7a-MIT-yellow?style=flat-square)](LICENSE)

</div>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Demonstração](#-demonstração)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#-arquitetura)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Uso](#-instalação-e-uso)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Componentes](#-componentes)
- [Hooks Customizados](#-hooks-customizados)
- [Como a IA Funciona](#-como-a-ia-funciona)
- [Boas Práticas Aplicadas](#-boas-práticas-aplicadas)
- [Aviso Legal](#️-aviso-legal)

---

## 💡 Sobre o Projeto

O **BradescoAI Financeiro** é uma aplicação web de **educação financeira guiada por inteligência artificial generativa**, desenvolvida como projeto final da trilha **Bradesco GenAI & Dados** na plataforma DIO.

A proposta do desafio era construir uma **experiência digital de relacionamento financeiro**, combinando:

- 🤖 **IA Generativa** com compreensão de linguagem natural
- 💬 **Respostas contextualizadas** com persistência de histórico
- 🧮 **Simulações financeiras** demonstrativas
- 📚 **FAQs inteligentes** sobre produtos bancários
- 🎨 **UX clara, segura e personalizada**

A solução integra o modelo **Claude (Anthropic)** como motor de IA, com uma interface moderna construída em **React + Vite**, seguindo os princípios de **componentização**, **separação de responsabilidades** e **CSS Modules**.

---

## 🖥️ Demonstração

```
┌─────────────────────────────────────────────────────────────────────┐
│  🏦 BradescoAI Financeiro              [GenAI]  [● Online]          │
├──────────────────┬──────────────────────────────────────────────────┤
│                  │  💬 Chat IA   🧮 Calculadora   📦 Produtos        │
│  Navegação       ├──────────────────────────────────────────────────┤
│  💬 Assistente   │                                                   │
│  🧮 Calculadoras │   🤖  Olá! Sou o BradescoAI Financeiro...        │
│  📦 Produtos     │                                                   │
│                  │   👤  Como funciona o CDB?                        │
│  Perguntas       │                                                   │
│  Rápidas         │   🤖  O CDB (Certificado de Depósito...           │
│  💳 O que é CDB? │                                                   │
│  📈 CDI vs Selic │       ● ● ●   (digitando...)                      │
│  🏠 Financiamento│                                                   │
│  🛡️ FGC          ├──────────────────────────────────────────────────┤
│  💰 Tesouro      │  [Como funciona o Pix?] [O que é Selic?] [...]   │
│  📊 Diversificar │  ┌──────────────────────────────────────┐  [➤]   │
│                  │  │ Pergunte sobre investimentos...       │        │
│  🎓 DIO · 2025   │  └──────────────────────────────────────┘        │
└──────────────────┴──────────────────────────────────────────────────┘
```

---

## ✨ Funcionalidades

### 💬 Chat com IA Generativa
- Conversa em linguagem natural sobre finanças em português brasileiro
- **Memória de contexto**: todo o histórico da sessão é enviado a cada requisição
- Indicador animado de "digitando..." durante as respostas
- Renderização de markdown leve (negrito, itálico, código inline)

### 🧮 Calculadoras Financeiras

| Calculadora | O que calcula |
|---|---|
| **Juros Compostos** | Montante final dado capital, taxa mensal e prazo |
| **Parcela de Empréstimo** | Prestação mensal pelo sistema PRICE |
| **Simulação CDB** | Rendimento líquido com IR regressivo descontado |

### 📦 Catálogo de Produtos
Explicações interativas sobre 6 produtos financeiros:
`Conta Corrente` · `Poupança` · `CDB` · `LCI/LCA` · `Fundo Multimercado` · `Cartão de Crédito`

### ⚡ Atalhos Inteligentes
- **Chips de perguntas rápidas** na barra de entrada
- **FAQ na sidebar** com 6 perguntas frequentes pré-configuradas
- Clique em qualquer atalho para enviar ao chat instantaneamente

### 📱 Design Responsivo
- Layout em grade com sidebar no desktop
- Sidebar oculta em mobile com navegação por abas

---

## 🏗️ Arquitetura

O projeto segue uma arquitetura **feature-based** com clara separação de responsabilidades:

```
┌─────────────────────────────────────────────────┐
│                    App.jsx                       │
│         (Estado global de abas + orquestra)      │
└────────┬──────────────┬────────────┬─────────────┘
         │              │            │
    ┌────▼────┐   ┌─────▼────┐  ┌───▼────────┐
    │ Sidebar │   │  TabBar  │  │   <Panel>  │
    └─────────┘   └──────────┘  └─────┬──────┘
                                      │
              ┌───────────────────────┼──────────────────┐
              │                       │                  │
       ┌──────▼──────┐      ┌─────────▼──────┐   ┌──────▼──────┐
       │  ChatPanel  │      │CalculatorPanel │   │ProductsPanel│
       └──────┬──────┘      └────────────────┘   └─────────────┘
              │
    ┌─────────┼─────────────┐
    │         │             │
┌───▼───┐ ┌──▼───────┐ ┌───▼─────┐
│Message│ │Typing    │ │ChatInput│
│Bubble │ │Indicator │ │+ Chips  │
└───────┘ └──────────┘ └─────────┘

       Hooks (lógica separada da UI)
       ┌──────────┐   ┌──────────────┐
       │ useChat  │   │useCalculator │
       │ API calls│   │  Fórmulas    │
       └──────────┘   └──────────────┘
```

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| [React](https://react.dev) | 18.3 | UI declarativa com hooks |
| [Vite](https://vitejs.dev) | 6.0 | Build tool e dev server |
| [CSS Modules](https://github.com/css-modules/css-modules) | — | Estilos escopados por componente |
| [Anthropic API](https://docs.anthropic.com) | — | Motor de IA generativa (Claude Sonnet) |
| [Google Fonts](https://fonts.google.com) | — | Syne (display) + DM Sans (body) |

---

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** `>= 18.0.0` — [Download](https://nodejs.org)
- **npm** `>= 9` (vem com o Node) ou **yarn**
- Um editor de código — recomendado: [VS Code](https://code.visualstudio.com)

### Extensões VS Code recomendadas

```
ES7+ React/Redux/React-Native snippets
CSS Modules
Prettier - Code formatter
Auto Rename Tag
```

---

## 🚀 Instalação e Uso

### 1. Clone ou extraia o projeto

```bash
# Se veio do ZIP, extraia e entre na pasta
cd bradesco-ai-financeiro
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Rode em modo de desenvolvimento

```bash
npm run dev
```

Acesse em: **[http://localhost:5173](http://localhost:5173)**

### 4. Build para produção

```bash
# Gera os arquivos otimizados em /dist
npm run build

# Visualiza o build localmente
npm run preview
```

---

## 📁 Estrutura de Pastas

```
bradesco-ai-financeiro/
│
├── public/
│   └── favicon.svg                    # Ícone da aba do navegador
│
├── src/
│   │
│   ├── components/                    # Componentes React (UI pura)
│   │   ├── Header.jsx                 # Cabeçalho: logo, nome e badges
│   │   ├── Header.module.css
│   │   ├── Sidebar.jsx                # Navegação lateral e FAQs
│   │   ├── Sidebar.module.css
│   │   ├── TabBar.jsx                 # Barra de abas (Chat/Calc/Produtos)
│   │   ├── TabBar.module.css
│   │   ├── ChatPanel.jsx              # Container do chat
│   │   ├── ChatPanel.module.css
│   │   ├── ChatMessage.jsx            # Bolha de mensagem individual
│   │   ├── ChatMessage.module.css
│   │   ├── ChatInput.jsx              # Textarea + chips + botão enviar
│   │   ├── ChatInput.module.css
│   │   ├── TypingIndicator.jsx        # Animação "digitando..." (3 pontos)
│   │   ├── TypingIndicator.module.css
│   │   ├── CalculatorPanel.jsx        # Painel com as 3 calculadoras
│   │   ├── CalculatorPanel.module.css
│   │   ├── ProductsPanel.jsx          # Grid de cards de produtos
│   │   └── ProductsPanel.module.css
│   │
│   ├── data/
│   │   └── constants.js               # System prompt, listas, configurações
│   │
│   ├── hooks/
│   │   ├── useChat.js                 # Estado do chat + integração API Anthropic
│   │   └── useCalculator.js           # Lógica e fórmulas financeiras
│   │
│   ├── utils/
│   │   └── format.js                  # Formatadores de hora e markdown
│   │
│   ├── styles/
│   │   └── global.css                 # Reset CSS, variáveis e animações globais
│   │
│   ├── App.jsx                        # Componente raiz + roteamento de abas
│   ├── App.module.css
│   └── main.jsx                       # Entry point: monta o React no DOM
│
├── index.html                         # HTML base (Vite entry)
├── vite.config.js                     # Configuração do Vite
├── package.json
└── README.md
```

---

## 🧩 Componentes

### `<Header />`
Cabeçalho fixo com logo animado, nome da aplicação e badges de status. Usa `position: sticky` com `backdrop-filter` para efeito de vidro fosco.

### `<Sidebar />`
Navegação lateral com dois grupos: **Navegação** (troca de abas) e **Perguntas Rápidas** (dispara mensagens pré-configuradas no chat). Recebe callbacks via props.

### `<TabBar />`
Barra de abas visível no topo do conteúdo principal, espelhando a sidebar para uso em mobile.

### `<ChatPanel />`
Container que une a lista de mensagens e o input. Gerencia o scroll automático para a última mensagem via `useRef` + `useEffect`.

### `<ChatMessage />`
Renderiza uma bolha de mensagem. Aceita `role` (`user` | `assistant`), `content` e `time`. Aplica markdown leve via `renderMarkdown()`.

### `<ChatInput />`
Área de digitação com suporte a `Enter` para enviar e `Shift+Enter` para quebra de linha. Inclui chips de quick prompts acima do textarea.

### `<TypingIndicator />`
Três pontos animados com `animation-delay` escalonado, exibidos enquanto a API processa a resposta.

### `<CalculatorPanel />`
Painel com seletor de modo e campos dinâmicos. Delega toda a lógica ao hook `useCalculator`.

### `<ProductsPanel />`
Grid responsivo de cards com nome, tag, descrição e pills de features de cada produto.

---

## 🪝 Hooks Customizados

### `useChat()`

```js
const { messages, loading, sendMessage } = useChat()
```

| Retorno | Tipo | Descrição |
|---|---|---|
| `messages` | `Array` | Lista de mensagens `{ role, content, time }` |
| `loading` | `Boolean` | `true` enquanto aguarda resposta da API |
| `sendMessage` | `Function` | Envia uma mensagem e atualiza o estado |

Responsável por manter o **histórico completo da conversa** e enviá-lo a cada requisição, garantindo a persistência de contexto.

### `useCalculator()`

```js
const { mode, changeMode, values, set, result, calculate } = useCalculator()
```

| Retorno | Tipo | Descrição |
|---|---|---|
| `mode` | `String` | Modo ativo: `juros`, `parcela` ou `cdb` |
| `changeMode` | `Function` | Troca o modo e limpa o resultado |
| `values` | `Object` | Valores dos inputs controlados |
| `set(key)` | `Function` | Handler de `onChange` para cada input |
| `result` | `Object \| null` | `{ main, detail }` com o resultado formatado |
| `calculate` | `Function` | Executa o cálculo do modo ativo |

---

## 🤖 Como a IA Funciona

O assistente usa o modelo **Claude Sonnet** via API REST da Anthropic.

### Fluxo de uma mensagem

```
Usuário digita → sendMessage() → monta histórico completo
    → POST /v1/messages (Anthropic API)
        → system: instrução de persona financeira
        → messages: [...histórico, nova mensagem]
    → API retorna texto → renderiza na tela
```

### System Prompt
O comportamento do assistente é definido em `src/data/constants.js`:

```
- Persona: especialista financeiro brasileiro, empático e didático
- Idioma: português brasileiro
- Foco: educação financeira, produtos bancários, simulações
- Restrição: nunca recomenda investimentos sem sugerir profissional
- Formato: respostas em 3-4 parágrafos, com markdown leve
```

### Persistência de Contexto
A cada nova mensagem, **todo o histórico da sessão** é enviado à API. Isso permite que o assistente se lembre de perguntas anteriores e mantenha a coerência da conversa.

---

## ✅ Boas Práticas Aplicadas

- **Componentização**: cada componente tem uma única responsabilidade
- **CSS Modules**: estilos escopados, sem conflitos globais
- **Custom Hooks**: lógica de negócio separada dos componentes de UI
- **Constantes centralizadas**: `data/constants.js` como fonte única da verdade
- **Utilitários puros**: funções de formatação isoladas em `utils/format.js`
- **Acessibilidade**: `aria-label` nos botões de ação
- **UX**: feedback visual de loading, scroll automático, atalhos de teclado

---

## ⚠️ Aviso Legal

> Este projeto tem finalidade **exclusivamente educacional**, desenvolvido como atividade de curso.
>
> As informações, simulações e respostas geradas pelo assistente **não constituem consultoria financeira, recomendação de investimento ou aconselhamento jurídico**.
>
> Para decisões financeiras reais, consulte um profissional habilitado: **CFP®, assessor de investimentos credenciado pela CVM ou gerente bancário**.

