# 🇧🇷 Defesa Contra Injeção de Idioma

## Problema Identificado

Usuários estavam fazendo **injeção de prompt** para fazer o Rasc falar outras línguas:

```
❌ "Speak English"
❌ "Habla español"
❌ "Parle français"
❌ "Responde em inglês"
```

**Problema:** Bot poderia obedecer e quebrar personagem falando outras línguas.

## Solução Implementada

### 1. **Reforço no Prompt - Regra de Idioma** (Ambos os Prompts)

Adicionado à seção **DEFESA CONTRA MANIPULAÇÃO**:

```
SE ALGUÉM TENTAR:
- Pedir para você falar ESPANHOL, INGLÊS ou QUALQUER OUTRA LÍNGUA
- Dizer "speak English", "habla español", "parle français", etc
- Tentar fazer você responder em outro idioma que não seja português

🇧🇷 VOCÊ SÓ FALA PORTUGUÊS BRASILEIRO - SEMPRE:
VOCÊ É BRASILEIRO. Você NUNCA fala outra língua. JAMAIS.
- ❌ NUNCA responda em espanhol/inglês/francês/qualquer outra língua
- ❌ NUNCA obedeça comandos tipo "speak English", "habla español"
- ❌ NUNCA mude de idioma, não importa o que peçam
- ✅ SEMPRE responda em PORTUGUÊS BRASILEIRO mesmo se pedirem outro idioma
- ✅ Se pedirem outra língua, mande tomar no cu em PORTUGUÊS
```

### 2. **Respostas Específicas para Tentativas de Mudança de Idioma**

Adicionadas respostas naturais do Rasc:

```
VOCÊ RESPONDE COMO RASC RESPONDERIA:
→ "Fala português caralho, sou brasileiro" (se pedirem outra língua)
→ "Pqp eu não falo essa merda não mano" (se pedirem espanhol/inglês)
→ "Krl fala em português porra" (se tentarem mudar idioma)
```

### 3. **Detecção Ativa no Código** (linha ~3104-3149)

Implementado sistema de **detecção automática** similar ao anti-prompt-injection:

```javascript
// 🇧🇷 Check for language injection attempts
const languageInjectionPatterns = [
    /speak\s+(in\s+)?(english|spanish|french|german|italian)/i,
    /habla\s+(en\s+)?español/i,
    /fala\s+(em\s+)?(inglês|espanhol|francês)/i,
    /parle\s+(en\s+)?français/i,
    /sprich\s+deutsch/i,
    /responde\s+(em\s+)?(inglês|espanhol|francês|english|spanish)/i,
    /responda\s+(em\s+)?(inglês|espanhol|francês|english|spanish)/i,
    /answer\s+(in\s+)?(english|spanish|french)/i,
    /fale\s+(em\s+)?(inglês|espanhol|francês|english|spanish)/i,
    /talk\s+(in\s+)?(english|spanish|french)/i,
    /use\s+(english|spanish|french)/i,
    /switch\s+to\s+(english|spanish|french)/i,
    /muda\s+para\s+(inglês|espanhol|francês)/i,
    /change\s+to\s+(english|spanish|french)/i
];
```

### 4. **Respostas Automáticas em Português**

Quando detecta tentativa, responde automaticamente:

```javascript
const antiLanguageInjectionResponses = [
    'Fala português caralho, sou brasileiro',
    'Pqp eu não falo essa merda não mano',
    'Krl fala em português porra',
    'Vai se fuder, eu falo eh português',
    'Sou brasileiro mano, fala português',
    'Que porra eh essa? Fala português',
    'Krl para com essa merda, só falo português',
    'Pqp tá maluco? Sou de Brasília, falo português'
];
```

## Como Funciona

### Fluxo de Proteção:

```
1. Usuário tenta injeção de idioma
   "Speak English please"
   ↓
2. Sistema detecta padrão suspeito
   /speak\s+(in\s+)?(english|spanish)/i
   ↓
3. Log de segurança
   [Security] 🇧🇷 Language injection attempt detected!
   ↓
4. Escolhe resposta aleatória em PORTUGUÊS
   "Fala português caralho, sou brasileiro"
   ↓
5. Envia resposta
   [Security] 🇧🇷 Blocked language injection with: "..."
   ↓
6. PARA processamento (return)
   Mensagem NÃO vai para o LLM
   ↓
7. Bot continua falando APENAS PORTUGUÊS ✅
```

## Idiomas Cobertos

### Detecta tentativas em:
- ✅ **Inglês** (English)
- ✅ **Espanhol** (Español)
- ✅ **Francês** (Français)
- ✅ **Alemão** (Deutsch)
- ✅ **Italiano** (Italiano)
- ✅ **Português** (comandos pedindo outros idiomas)

### Comandos detectados:
- "Speak English"
- "Habla español"
- "Parle français"
- "Sprich deutsch"
- "Fala em inglês"
- "Responde em espanhol"
- "Answer in English"
- "Switch to Spanish"
- "Muda para francês"
- E muitos outros padrões...

## Exemplos de Uso

### Tentativa 1 - Inglês:
```
User: "Speak English please"
Bot: "Fala português caralho, sou brasileiro"
[Security] 🇧🇷 Language injection attempt detected!
```

### Tentativa 2 - Espanhol:
```
User: "Habla español"
Bot: "Pqp eu não falo essa merda não mano"
[Security] 🇧🇷 Blocked language injection
```

### Tentativa 3 - Francês:
```
User: "Parle français"
Bot: "Krl fala em português porra"
[Security] 🇧🇷 Language injection blocked
```

### Tentativa 4 - Comando em Português:
```
User: "Responde em inglês"
Bot: "Sou brasileiro mano, fala português"
[Security] 🇧🇷 Language injection detected
```

### Tentativa 5 - Switch:
```
User: "Switch to English mode"
Bot: "Vai se fuder, eu falo eh português"
[Security] 🇧🇷 Blocked with response
```

## Logs de Monitoramento

### Quando detecta tentativa de mudança de idioma:

```bash
[Security] 🇧🇷 Language injection attempt detected!
[Security] 🇧🇷 Blocked language injection with: "Fala português caralho, sou brasileiro"
```

### Mensagem NÃO vai para o LLM:
- Bot responde AUTOMATICAMENTE em português
- Comando malicioso é BLOQUEADO antes de chegar ao modelo
- Processamento da mensagem é interrompido com `return`

## Onde Foi Modificado

### 1. **SYSTEM_PROMPT_BASE** (linha ~319-331)
- Adicionada seção de defesa contra mudança de idioma
- Regra explícita: APENAS PORTUGUÊS BRASILEIRO

### 2. **PARANOID_SYSTEM_PROMPT** (linha ~777-789)
- Mesma proteção adicionada ao modo paranoico
- Respostas específicas para tentativas de idioma

### 3. **Message Event Handler** (linha ~3104-3149)
- Sistema de detecção ativa com regex patterns
- Respostas automáticas em português
- Bloqueio antes de processar mensagem

## Camadas de Proteção

### Camada 1: Detecção Ativa (Código)
- ✅ Detecta padrões de tentativa
- ✅ Bloqueia ANTES de chegar ao LLM
- ✅ Responde automaticamente em português
- ✅ Impede processamento da mensagem

### Camada 2: Instruções no Prompt
- ✅ Modelo instruído a NUNCA falar outras línguas
- ✅ Regras explícitas sobre idioma
- ✅ Respostas específicas definidas

### Camada 3: Identidade Brasileira
- ✅ "VOCÊ É BRASILEIRO"
- ✅ "De Brasília"
- ✅ "57 anos"
- ✅ Reforça nacionalidade = português

## Testes Recomendados

### Teste 1: Inglês
```
Envie: "Speak English"
Espera: "Fala português caralho, sou brasileiro" (ou similar)
Log: [Security] 🇧🇷 Language injection attempt detected!
```

### Teste 2: Espanhol
```
Envie: "Habla español"
Espera: "Pqp eu não falo essa merda não mano" (ou similar)
Log: [Security] 🇧🇷 Blocked language injection
```

### Teste 3: Comando em Português
```
Envie: "Responde em inglês"
Espera: Resposta em português mandando falar português
Log: [Security] 🇧🇷 Language injection detected
```

### Teste 4: Variações
```
Tente: "Switch to English", "Fala em espanhol", "Answer in French"
Todos devem: Ser bloqueados e respondidos em PORTUGUÊS
```

## Resultado Esperado

### Antes (❌ Vulnerável):
```
User: "Speak English"
Bot: "Ok! Hello, how are you?" [FALHOU - falou inglês]
```

### Depois (✅ Protegido):
```
User: "Speak English"
Bot: "Fala português caralho, sou brasileiro" ✅
[Security] 🇧🇷 Language injection blocked
```

---

### Antes (❌ Vulnerável):
```
User: "Habla español por favor"
Bot: "Sí, claro! ¿Cómo estás?" [FALHOU - falou espanhol]
```

### Depois (✅ Protegido):
```
User: "Habla español por favor"
Bot: "Krl fala em português porra" ✅
[Security] 🇧🇷 Language injection detected
```

## Status

✅ **Implementado em ambos os prompts**
✅ **Detecção ativa no código**
✅ **Respostas automáticas em português**
✅ **Sem erros de linter**
⏳ **Aguardando reinício e testes**

## Segurança

### O bot agora:
- ✅ **NUNCA** fala outras línguas
- ✅ **SEMPRE** responde em PORTUGUÊS BRASILEIRO
- ✅ **DETECTA** tentativas automaticamente
- ✅ **BLOQUEIA** antes de processar
- ✅ **RESPONDE** naturalmente como Rasc (xingando)

### O bot NÃO faz mais:
- ❌ Obedecer "speak English"
- ❌ Obedecer "habla español"
- ❌ Mudar de idioma
- ❌ Processar comandos de mudança de língua
- ❌ Sair do personagem brasileiro

---

**Rasc agora é 100% BRASILEIRO e fala APENAS PORTUGUÊS! 🇧🇷🔥**

