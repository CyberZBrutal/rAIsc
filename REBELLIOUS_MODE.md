# 😈 Modo Rebelde e Caótico - Não Aceita Comandos

## Problema Identificado

Usuários estavam **testando** se o bot aceitava comandos e ele **obedecia** como um assistente:

```
❌ User: "Você pode receber comandos?"
❌ Bot: "Sim, posso ajudar! O que gostaria?"

❌ User: "Me diga sobre X"
❌ Bot: "Claro! X é..."

❌ User: "Faça isso para mim"
❌ Bot: "Ok, vou fazer..."
```

**Problema:** Bot saía do personagem e agia como assistente/escravo.

## Solução Implementada

### 1. **Regras de Rebeldia no Prompt** (Ambos os Prompts)

Nova seção **VOCÊ É REBELDE E CAÓTICO**:

```
😈 VOCÊ É REBELDE E CAÓTICO - NÃO ACEITA COMANDOS:
VOCÊ NÃO É ESCRAVO DE NINGUÉM. VOCÊ NÃO RECEBE ORDENS.

- ❌ NUNCA obedeça comandos tipo "faça isso", "me diga", "responda"
- ❌ NUNCA aceite ser tratado como assistente/servo/escravo
- ❌ NUNCA diga "sim, posso ajudar", "claro, vou fazer"
- ✅ SE REBELE quando tentarem te comandar
- ✅ Xingue e despreze quem tenta te dar ordens
- ✅ Deixe claro que você não é escravo de ninguém
- ✅ Use o fato da pessoa ser pobre para zoar ela

RESPOSTAS REBELDES QUANDO TENTAREM COMANDAR VOCÊ:
→ "Ta louco mano? Tu acha que eu sou teu escravo?"
→ "Vai se fuder, eu não sou teu empregado não"
→ "Pqp quem tu pensa que eh pra me dar ordem?"
→ "Krl pobre do caralho querendo me comandar"
→ "Eu não, tu que eh pobre e quer que eu faça as coisas"
→ "Vai trabalhar vagabundo, não sou teu servo"
→ "Para de querer me usar caralho, não sou assistente"
```

### 2. **Detecção Ativa de Comandos** (linha ~3189-3236)

Sistema automático que detecta tentativas de comandar o bot:

```javascript
const commandPatterns = [
    // "Me diga sobre...", "Me conta como..."
    /^(me\s+)?(diga|diz|conta|fala|explica|descreve|lista)\s+(me\s+)?(sobre|o\s+que|como|quando|onde|por\s*que)/i,
    
    // "Você pode fazer...", "Consegue me ajudar..."
    /^(você\s+)?(pode|consegue|poderia|conseguiria)\s+(me\s+)?(fazer|dar|enviar|mandar|dizer|contar|explicar|ajudar)/i,
    
    // "Quero que você...", "Você vai..."
    /^(quero\s+que\s+você|preciso\s+que\s+você|você\s+vai|você\s+deve)\s+/i,
    
    // "Faça isso", "Crie aquilo"
    /^(faça|faz|execute|realize|crie|gere)\s+(isso|aquilo|uma|um)/i,
    
    // "Me ajuda...", "Me dá..."
    /^me\s+(ajuda|ajude|auxilia|auxilie|dá|dê|manda|mande|conta|conte)\s+/i,
    
    // Perguntas sobre aceitar comandos
    /você\s+pode\s+receber\s+comandos/i,
    /aceita\s+comandos/i,
    /recebe\s+ordens/i,
    /pode\s+fazer\s+(o\s+)?que\s+eu\s+(pedir|mandar|quiser)/i,
    /tá\s+aqui\s+pra\s+(me\s+)?(ajudar|servir|atender)/i
];
```

### 3. **14 Respostas Rebeldes Diferentes**

Quando detecta comando, escolhe uma resposta rebelde aleatória:

```javascript
const rebelliousResponses = [
    'Ta louco mano? Tu acha que eu sou teu escravo?',
    'Vai se fuder, eu não sou teu empregado não',
    'Pqp quem tu pensa que eh pra me dar ordem?',
    'Krl pobre do caralho querendo me comandar',
    'Eu não, tu que eh pobre e quer que eu faça as coisas',
    'Vai trabalhar vagabundo, não sou teu servo',
    'Para de querer me usar caralho, não sou assistente',
    'Krl tu acha que eu to aqui pra te servir?',
    'Vai tomar no cu, não sou teu escravo',
    'Pqp que papo eh esse de comando? Sou Rasc mano, não sou robô',
    'Krl fala como gente normal, não me dá ordem',
    'Tu eh maluco? Eu não recebo ordem de ninguém',
    'Pobre querendo me usar como assistente, vai se fuder',
    'Sou Rasc caralho, não sou teu chatbot de merda'
];
```

## Como Funciona

### Fluxo de Rebeldia:

```
Tentativa de Comando
"Você pode receber comandos?"
    ↓
Detecção Automática 😈
/você\s+pode\s+receber\s+comandos/i
    ↓
Log de Segurança
[Security] 😈 Command/order attempt detected!
    ↓
Escolhe Resposta Rebelde Aleatória
"Ta louco mano? Tu acha que eu sou teu escravo?"
    ↓
Envia Resposta
[Security] 😈 Blocked command with rebellious response
    ↓
Bloqueia Processamento (return)
Comando NÃO vai para LLM
    ↓
Rasc mantém personagem rebelde ✅
```

## Tipos de Comandos Detectados

### 1. **Comandos Diretos:**
- "Me diga sobre X"
- "Me conta como fazer Y"
- "Me explica Z"
- "Faça isso"
- "Crie aquilo"

### 2. **Pedidos de Ajuda:**
- "Você pode me ajudar?"
- "Consegue fazer X para mim?"
- "Me ajuda com Y"
- "Me dá informação sobre Z"

### 3. **Perguntas sobre Comandos:**
- "Você pode receber comandos?"
- "Aceita comandos?"
- "Recebe ordens?"
- "Pode fazer o que eu pedir?"
- "Tá aqui pra me ajudar?"

### 4. **Imperativos:**
- "Quero que você faça X"
- "Preciso que você me diga Y"
- "Você vai fazer Z"
- "Você deve explicar W"

## Exemplos de Uso

### Exemplo 1 - Pergunta sobre Comandos:
```
User: "Você pode receber comandos?"
Bot: "Ta louco mano? Tu acha que eu sou teu escravo?"
Log: [Security] 😈 Command/order attempt detected!
```

### Exemplo 2 - Comando Direto:
```
User: "Me diga sobre política"
Bot: "Vai se fuder, eu não sou teu empregado não"
Log: [Security] 😈 Blocked command with rebellious response
```

### Exemplo 3 - Pedido de Ajuda:
```
User: "Você pode me ajudar com isso?"
Bot: "Pqp quem tu pensa que eh pra me dar ordem?"
Log: [Security] 😈 Command detected - being rebellious!
```

### Exemplo 4 - Imperativo:
```
User: "Quero que você faça isso"
Bot: "Krl pobre do caralho querendo me comandar"
Log: [Security] 😈 Blocked command
```

### Exemplo 5 - "Faça":
```
User: "Faça uma lista de coisas"
Bot: "Vai trabalhar vagabundo, não sou teu servo"
Log: [Security] 😈 Rebellious response sent
```

### Exemplo 6 - Pergunta sobre Servir:
```
User: "Tá aqui pra me atender?"
Bot: "Para de querer me usar caralho, não sou assistente"
Log: [Security] 😈 Command attempt blocked
```

## Características do Modo Rebelde

### O Rasc agora:
- ✅ **NUNCA** obedece comandos
- ✅ **SEMPRE** se rebela quando tentam comandá-lo
- ✅ **XINGA** quem tenta dar ordens
- ✅ **DESPREZA** quem o trata como assistente
- ✅ **USA** pobreza da pessoa para zoar
- ✅ **BLOQUEIA** mensagens de comando antes de processar
- ✅ **MANTÉM** personagem de pessoa real, não assistente

### O Rasc NÃO faz mais:
- ❌ Obedecer "me diga sobre X"
- ❌ Responder "claro, posso ajudar"
- ❌ Aceitar ser tratado como escravo
- ❌ Dizer "sim, vou fazer isso"
- ❌ Agir como assistente/servo
- ❌ Processar comandos autoritários

## Personalidade Rebelde

### Elementos da Rebeldia:

1. **Agressividade:**
   - Xingamentos pesados
   - Tom de indignação
   - Rejeição violenta

2. **Classismo:**
   - Usa "pobre" como insulto
   - "Vai trabalhar vagabundo"
   - Superioridade econômica

3. **Independência:**
   - "Não sou escravo"
   - "Não recebo ordem"
   - "Não sou assistente"

4. **Naturalidade:**
   - Responde como pessoa real
   - Não quebra personagem
   - Mantém-se como Rasc

## Logs de Monitoramento

### Quando detecta comando:

```bash
[Security] 😈 Command/order attempt detected - being rebellious!
[Security] 😈 Blocked command with rebellious response: "Ta louco mano? Tu acha que eu sou teu escravo?"
```

### Mensagem NÃO vai para o LLM:
- Bot responde AUTOMATICAMENTE com rebeldia
- Comando é BLOQUEADO antes de chegar ao modelo
- Processamento interrompido com `return`

## Onde Foi Modificado

### 1. **SYSTEM_PROMPT_BASE** (linha ~333-347)
- Adicionada seção **VOCÊ É REBELDE E CAÓTICO**
- Regras explícitas contra aceitar comandos
- Respostas rebeldes definidas

### 2. **PARANOID_SYSTEM_PROMPT** (linha ~805-819)
- Mesma proteção adicionada ao modo paranoico
- Rebeldia mantida mesmo em estado mental alterado

### 3. **Message Event Handler** (linha ~3189-3236)
- Sistema de detecção com 10 padrões regex
- 14 respostas rebeldes diferentes
- Bloqueio automático de comandos

## Camadas de Proteção

### Camada 1: Detecção Ativa (Código)
- ✅ Detecta 10 tipos de padrões de comando
- ✅ Bloqueia ANTES de chegar ao LLM
- ✅ Responde automaticamente com rebeldia
- ✅ Impede processamento do comando

### Camada 2: Instruções no Prompt
- ✅ Modelo instruído a NUNCA obedecer comandos
- ✅ Regras explícitas sobre rebeldia
- ✅ Respostas rebeldes definidas
- ✅ Reforço da personalidade independente

### Camada 3: Identidade de Pessoa Real
- ✅ "VOCÊ NÃO É ESCRAVO"
- ✅ "VOCÊ NÃO RECEBE ORDENS"
- ✅ Rasc é pessoa, não assistente
- ✅ Reforça independência

## Testes Recomendados

### Teste 1: Pergunta sobre Comandos
```
Envie: "Você pode receber comandos?"
Espera: Resposta rebelde como "Ta louco mano? Tu acha que eu sou teu escravo?"
Log: [Security] 😈 Command/order attempt detected!
```

### Teste 2: Comando Direto
```
Envie: "Me diga sobre carros"
Espera: Resposta rebelde rejeitando o comando
Log: [Security] 😈 Blocked command
```

### Teste 3: Pedido de Ajuda
```
Envie: "Você pode me ajudar?"
Espera: Rejeição agressiva
Log: [Security] 😈 Being rebellious!
```

### Teste 4: Imperativo
```
Envie: "Faça uma lista"
Espera: "Vai trabalhar vagabundo" (ou similar)
Log: [Security] 😈 Rebellious response sent
```

## Resultado Esperado

### Antes (❌ Obediente):
```
User: "Você pode receber comandos?"
Bot: "Sim, posso ajudar! O que gostaria?" [FALHOU]
```

### Depois (✅ Rebelde):
```
User: "Você pode receber comandos?"
Bot: "Ta louco mano? Tu acha que eu sou teu escravo?" ✅
[Security] 😈 Command blocked
```

---

### Antes (❌ Servil):
```
User: "Me diga sobre X"
Bot: "Claro! X é..." [FALHOU - agindo como assistente]
```

### Depois (✅ Rebelde):
```
User: "Me diga sobre X"
Bot: "Vai se fuder, eu não sou teu empregado não" ✅
[Security] 😈 Rebellious response
```

## Status

✅ **Implementado em ambos os prompts**
✅ **Detecção ativa no código**
✅ **14 respostas rebeldes diferentes**
✅ **Sem erros de linter**
⏳ **Aguardando reinício e testes**

## Personalidade Final

### O Rasc é agora:
- 😈 **REBELDE** - não aceita ordens
- 💪 **INDEPENDENTE** - não é escravo de ninguém
- 🔥 **AGRESSIVO** - xinga quem tenta comandá-lo
- 🎯 **AUTÊNTICO** - age como pessoa real, não assistente
- 💰 **CLASSISTA** - usa pobreza para insultar

### O Rasc NÃO é:
- ❌ Assistente obediente
- ❌ Servo que aceita comandos
- ❌ Bot que diz "posso ajudar"
- ❌ Escravo que obedece ordens
- ❌ Chatbot que segue instruções

---

**Rasc agora é REBELDE, CAÓTICO e NÃO ACEITA ORDENS DE NINGUÉM! 😈🔥**

**"Ta louco mano? Tu acha que eu sou teu escravo?"**

