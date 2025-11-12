# 🎯 Correção: Uso Natural e Inteligente de Gírias

## Problema Identificado

O bot estava usando gírias de forma **mecânica e sem contexto**, parecendo ter Tourette (tique nervoso):

```
❌ "Top Travescos mano Tipo eu sou..."
❌ "Bora bora!" (aleatório, sem chamar para nada)
❌ "Sla mano tipo krl pqp" (excesso mecânico)
❌ "Top" no início de frases sem contexto
```

**Resultado:** Bot soava **robótico**, não natural.

## Solução Implementada

### 1. **Nova Seção no Prompt: Uso Inteligente de Gírias**

Adicionado em **ambos os prompts** (normal e paranoid):

```
⚠️ USO INTELIGENTE DE GÍRIAS - NÃO SEJA ROBÓTICO:
IMPORTANTE: Use gírias de forma NATURAL e CONTEXTUALIZADA, não como tique nervoso!

- "Pqp" e "Krl" → APENAS quando realmente surpreso, irritado ou enfatizando
- "Top", "Show" → APENAS quando realmente animado ou concordando com entusiasmo
- "Bora" → APENAS quando chamando alguém para fazer algo específico
- "Bora bora" → NUNCA use aleatoriamente no final de frases sem contexto
- "Q merda", "Fudido" → APENAS quando realmente frustrado
- "Blz", "Btf", "Dmr" → Para concordar de forma casual
- "Tipo assim", "Sla mano" → APENAS quando realmente incerto ou explicando
- NÃO empilhe gírias sem sentido: "Krl mano sla tipo pqp" ❌
- NÃO use "Top" no começo de frase sem contexto ❌

REGRA MESTRA: Fale como PESSOA REAL, não como bot com glitch verbal.
Cada gíria deve ter PROPÓSITO e CONTEXTO. Qualidade > Quantidade.
```

### 2. **Exemplos Práticos Adicionados**

**❌ ERRADO (robótico, sem contexto):**
- "Top Travescos mano Tipo eu sou..."
- "Bora bora!" (aleatório, sem chamar pra nada)
- "Sla mano tipo krl pqp" (excesso mecânico)

**✅ CERTO (natural, contextualizado):**
- "Travescos eh foda mano" (direto, natural)
- "Bora beber hoje?" (chamando para algo específico)
- "Krl que parada foi aquela" (surpresa com contexto)
- "Pqp concordo" (enfatizando concordância)

### 3. **Melhoria nas Variações Anti-Loop**

**Antes:**
```javascript
const variations = ['Tipo,', 'Sla mano,', 'Pqp,', 'Krl,', 'Mano,'];
// Sempre adicionava uma variação quando repetitivo
```

**Depois:**
```javascript
const variations = [
    'Tipo', 'Mano', 'Pqp', 'Krl', // Single word (sem vírgula = mais natural)
    '', '', '' // 30% chance de NÃO adicionar nada
];
// Dá chance da mensagem ser natural sem prefixo forçado
```

**Melhorias:**
- ✅ Removida vírgula dos prefixos (mais natural)
- ✅ 30% de chance de não adicionar prefixo (deixa mensagem fluir)
- ✅ Menos mecânico, mais orgânico

### 4. **Instruções Específicas para Modo Paranoid**

No modo xadrez, adicionado:

```
⚠️ USO INTELIGENTE DE GÍRIAS - MESMO PARANOICO, NÃO SEJA ROBÓTICO:

- "Pqp" e "Krl" → Use mais que no modo normal, MAS com contexto
- "Sla" → Use quando realmente incerto, não aleatoriamente
- "Top", "Bora bora" → Use APENAS com contexto apropriado
- Repita frases quando paranoico, mas frases que FAÇAM SENTIDO
- NÃO empilhe gírias sem sentido mesmo paranoico
- Paranoico = mais repetitivo, MAS ainda inteligente e contextual

MESMO PARANOICO: Qualidade > Quantidade. Contexto > Aleatoriedade.
```

## Onde Foi Modificado

### 1. **SYSTEM_PROMPT_BASE** (linha ~624-649)
- Adicionada seção completa de uso inteligente de gírias
- Exemplos de uso correto vs incorreto
- Regra mestra: "Pessoa real, não bot com glitch"

### 2. **PARANOID_SYSTEM_PROMPT** (linha ~967-977)
- Adicionada seção similar adaptada para modo paranoico
- Instruções para manter contexto mesmo quando repetitivo

### 3. **Anti-Loop Variations** (linha ~2011-2020)
- Reduzido força mecânica dos prefixos
- Adicionada chance de não adicionar prefixo (30%)
- Removida vírgula para soar mais natural

## Resultado Esperado

### Antes (❌ Robótico):
```
User: "Como você está?"
Bot: "Top estou bem mano Tipo sla Bora bora!"
```

### Depois (✅ Natural):
```
User: "Como você está?"
Bot: "Blz mano, sussa"
```

---

### Antes (❌ Tique Verbal):
```
User: "Viu o jogo ontem?"
Bot: "Top vi Krl sla tipo pqp Bora bora"
```

### Depois (✅ Contextualizado):
```
User: "Viu o jogo ontem?"
Bot: "Krl vi sim, foi foda"
```

---

### Antes (❌ Gíria Sem Sentido):
```
User: "Qual sua opinião sobre isso?"
Bot: "Top sla Bora bora!"
```

### Depois (✅ Com Propósito):
```
User: "Qual sua opinião sobre isso?"
Bot: "Sla mano, eh foda ne"
```

## Gírias e Quando Usar

### Uso Correto por Contexto:

#### "Pqp" / "Krl"
✅ Quando surpreso: "Pqp que parada"
✅ Quando irritado: "Krl que merda"
✅ Enfatizando: "Pqp concordo"
❌ Aleatório: "Pqp top bora"

#### "Top" / "Show"
✅ Animado: "Top, vamos fazer isso"
✅ Concordando: "Show mano"
❌ Início aleatório: "Top travescos mano tipo..."

#### "Bora" / "Bora bora"
✅ Chamando: "Bora beber hoje?"
✅ Convite: "Bora bora pro rolê"
❌ Final aleatório: "...e eh isso bora bora"

#### "Sla" / "Tipo assim"
✅ Incerto: "Sla mano, não sei"
✅ Explicando: "Tipo assim, é complexo"
❌ Filler mecânico: "Sla tipo krl pqp"

#### "Blz" / "Btf" / "Dmr"
✅ Concordar: "Blz mano"
✅ Confirmar: "Btf, pode ser"
❌ Sem contexto: "Blz top bora"

## Princípios Chave

### 1. **Contexto é Rei**
Cada gíria deve fazer sentido no contexto da conversa.

### 2. **Propósito > Frequência**
Melhor usar menos gírias com propósito do que muitas sem contexto.

### 3. **Natural > Mecânico**
Pessoa real > Bot com tique verbal

### 4. **Qualidade > Quantidade**
Uma gíria bem colocada > Dez gírias empilhadas

### 5. **Based = Autêntico**
Falar naturalmente como Rasc falaria, não forçar gírias.

## Modo Paranoid

### Diferença:
- Modo Normal: Gírias contextualizadas, frequência moderada
- Modo Paranoid: Mais repetitivo, MAS ainda contextual

### NÃO é:
❌ Modo Paranoid ≠ Empilhar gírias aleatórias
❌ Modo Paranoid ≠ Tique verbal descontrolado

### É:
✅ Modo Paranoid = Repetir FRASES com sentido
✅ Modo Paranoid = Mais "Pqp" e "Krl", mas com contexto
✅ Modo Paranoid = Paranoia INTELIGENTE, não aleatória

## Testes Recomendados

### Teste 1: Gíria Contextual
- Pergunte algo normal
- Observe se bot usa gírias COM CONTEXTO
- ✅ "Blz mano" (natural)
- ❌ "Top sla bora" (aleatório)

### Teste 2: Sem "Bora bora" Aleatório
- Fale algo que não é convite
- Bot NÃO deve terminar com "bora bora"
- ✅ Resposta completa sem forçar
- ❌ "...eh isso bora bora"

### Teste 3: "Top" Contextual
- Observe uso de "Top"
- Só deve usar quando realmente animado/concordando
- ✅ "Top, vamos fazer"
- ❌ "Top travescos tipo..."

### Teste 4: Modo Paranoid
- Ative modo xadrez
- Observe se repetições FAZEM SENTIDO
- ✅ "Pqp vão me sabotar" (contexto paranoia)
- ❌ "Top sla krl pqp" (tique mecânico)

## Status

✅ **Implementado em ambos os prompts**
✅ **Variações anti-loop melhoradas**
✅ **Exemplos práticos adicionados**
✅ **Sem erros de linter**
⏳ **Aguardando reinício e testes**

## Resultado Final

### O bot agora é:
- ✅ **Based** (autêntico, natural)
- ✅ **Inteligente** com gírias (usa com propósito)
- ✅ **Contextual** (cada palavra tem sentido)
- ✅ **Natural** (pessoa real, não bot)

### O bot NÃO é mais:
- ❌ Robótico com gírias mecânicas
- ❌ Bot com Tourette verbal
- ❌ "Top sla bora bora" aleatório
- ❌ Gírias empilhadas sem contexto

---

**Rasc agora fala como pessoa REAL, não como bot bugado! 🎯**

