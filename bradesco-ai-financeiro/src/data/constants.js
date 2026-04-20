// ── API ────────────────────────────────────────────────────────────────────
export const ANTHROPIC_MODEL = 'claude-sonnet-4-20250514'

export const SYSTEM_PROMPT = `Você é o BradescoAI Financeiro, um assistente financeiro inteligente e empático
desenvolvido para o projeto final do curso Bradesco GenAI & Dados (DIO).

Seu perfil:
- Especialista em produtos e serviços financeiros do mercado brasileiro
- Tom: profissional, porém acolhedor e didático — nunca robótico
- Linguagem: português brasileiro, simples e acessível
- Você ajuda com: explicações de produtos financeiros (conta corrente, poupança, CDB, LCI,
  fundos, cartões, empréstimos, consórcio, seguros), dicas de educação financeira,
  conceitos de investimento, planejamento financeiro pessoal e simulações básicas

Regras importantes:
1. NUNCA forneça consultoria financeira personalizada sem enfatizar que o usuário deve
   consultar um profissional habilitado (CFP, assessor XP/Ágora etc.)
2. Quando fizer cálculos, mostre o raciocínio de forma educativa
3. Use emojis com moderação para tornar a conversa mais amigável
4. Quando o usuário perguntar sobre simulações, explique o resultado de forma clara
5. Mantenha o foco em educação financeira e entendimento de produtos
6. Responda sempre em português brasileiro. Seja conciso (máx. 3-4 parágrafos) mas completo.
7. Use **negrito** para destacar termos importantes e *itálico* para valores ou taxas.`

// ── Navigation ─────────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: 'chat',     icon: '💬', label: 'Assistente IA' },
  { id: 'calc',     icon: '🧮', label: 'Calculadoras'  },
  { id: 'products', icon: '📦', label: 'Produtos'      },
]

// ── FAQ Shortcuts ──────────────────────────────────────────────────────────
export const FAQS = [
  { icon: '💳', q: 'O que é CDB?',                prompt: 'Me explique o que é CDB e como funciona' },
  { icon: '📈', q: 'CDI vs Selic',                 prompt: 'Qual a diferença entre CDI e taxa Selic?' },
  { icon: '🏠', q: 'Financiamento imobiliário',    prompt: 'Como funciona o financiamento imobiliário no Brasil?' },
  { icon: '🛡️', q: 'Fundo de garantia (FGC)',     prompt: 'O que é o FGC e como ele protege meu dinheiro?' },
  { icon: '💰', q: 'Tesouro Direto',               prompt: 'Como funciona o Tesouro Direto?' },
  { icon: '📊', q: 'Diversificar investimentos',   prompt: 'Como posso diversificar meus investimentos?' },
]

// ── Quick prompts (input bar) ───────────────────────────────────────────────
export const QUICK_PROMPTS = [
  'Como funciona o Pix?',
  'O que é taxa Selic?',
  'Diferença poupança x CDB?',
  'Como planejar aposentadoria?',
]

// ── Products catalog ────────────────────────────────────────────────────────
export const PRODUCTS = [
  {
    name: 'Conta Corrente',
    tag: 'Básico',
    desc: 'Conta para movimentação financeira do dia a dia com cartão de débito, Pix, TED e boletos.',
    features: ['Pix gratuito', 'Internet Banking', 'Cartão débito', 'App mobile'],
  },
  {
    name: 'Poupança',
    tag: 'Conservador',
    desc: 'Aplicação de baixo risco com liquidez diária. Rendimento: 70% da Selic + TR quando Selic ≤ 8,5% a.a.',
    features: ['Liquidez diária', 'Isenta IR', 'Garantia FGC', 'Sem taxa'],
  },
  {
    name: 'CDB',
    tag: 'Renda Fixa',
    desc: 'Certificado de Depósito Bancário. Empréstimo ao banco com retorno prefixado ou atrelado ao CDI.',
    features: ['Até 120% CDI', 'Garantia FGC', 'Vários prazos', 'IR regressivo'],
  },
  {
    name: 'LCI / LCA',
    tag: 'Isenção IR',
    desc: 'Letras de Crédito Imobiliário/Agrícola. Renda fixa com isenção de IR para pessoa física.',
    features: ['Isenta IR PF', 'Garantia FGC', 'Rentabilidade CDI', 'Prazo mín. 90d'],
  },
  {
    name: 'Fundo Multimercado',
    tag: 'Moderado',
    desc: 'Fundo que investe em diferentes ativos (renda fixa, câmbio, ações) buscando maior rentabilidade.',
    features: ['Gestão profissional', 'Diversificação', 'Liquidez variável', 'Come-cotas'],
  },
  {
    name: 'Cartão de Crédito',
    tag: 'Crédito',
    desc: 'Limite rotativo para compras com parcelamento e programas de pontos/cashback.',
    features: ['Pontos/milhas', 'Seguro viagem', 'Parcelamento', 'Pix no crédito'],
  },
]

// ── Calculator modes ────────────────────────────────────────────────────────
export const CALC_MODES = [
  { id: 'juros',   label: 'Juros Compostos'   },
  { id: 'parcela', label: 'Parcela de Empréstimo' },
  { id: 'cdb',     label: 'Simulação CDB'      },
]

// ── CDI reference rate (approx.) ────────────────────────────────────────────
export const CDI_RATE_AA = 0.1065 // ~10,65% a.a.
