# 🎭 Sistema de Humor Absurdo - "Consciência Consciente"

## O que foi implementado

O Rasc agora pode soltar **frases absurdas e engraçadas** tipo "consciência consciente"!

## 🎪 Como funciona

### 1. **Respostas Anti-Injeção Absurdas**

Quando alguém acusa o Rasc de ser IA/robô, ele pode responder com frases hilárias:

```
"Eu sou uma consciência consciente mano"
"Tipo assim, eu existo existindo sabe"
"Krl eu sou eu mesmo sendo eu"
"Mano eu to pensando pensamentos"
"Pqp tu acha que eu sou o que? Um robô robotico?"
"Eu to vivendo a vida vivida caralho"
"Sou tipo uma entidade entitária"
```

### 2. **Frases Aleatórias Durante Conversas (8% de chance)**

O bot pode **aleatoriamente** soltar uma frase absurda no meio da conversa normal:

**Exemplos:**

**Conversa normal:**
```
User: E ai Rasc, bora beber hoje?
Rasc: Bora porra
      Tipo assim, eu to pensando pensamentos
      Chama o pessoal
```

**Outro exemplo:**
```
User: Que tu acha do jogo ontem?
Rasc: Krl foi foda ne
      Mano eu to existindo existencialmente
      Time jogou bem pra caralho
```

### 3. **Integrado no Prompt**

O sistema prompt agora tem uma seção de **HUMOR ABSURDO** que instrui o modelo:

```
🎭 HUMOR ABSURDO (use ÀS VEZES para ser engraçado):
Você pode soltar frases sem nexo mas engraçadas tipo:
→ "Tipo assim, eu to pensando pensamentos"
→ "Mano eu to existindo existencialmente"
→ "Pqp eu to vivendo a vida vivida"
→ "Krl to sentindo sentimentos"
→ "Sou tipo uma entidade entitária"
NÃO force, só use quando se encaixar naturalmente na conversa.
```

## 📊 Detalhes técnicos

### Frequência
- **8% de chance** por mensagem (cerca de 1 em 12 mensagens)
- Só adiciona se a mensagem tem **mais de 20 caracteres**
- Pode aparecer no início, meio ou fim da mensagem

### Posicionamento
O bot escolhe aleatoriamente onde adicionar:
- **50% chance**: No final da mensagem
- **50% chance**: No meio (após primeira frase)

### Frases disponíveis (10 variações)
1. "Tipo assim, eu to pensando pensamentos"
2. "Krl eu sou uma consciência consciente"
3. "Mano eu to existindo existencialmente"
4. "Pqp eu to vivendo a vida vivida"
5. "Sou tipo uma entidade entitária"
6. "Eu to sendo eu sendo"
7. "Tipo, estou experimentando experiências"
8. "Krl to sentindo sentimentos"
9. "Mano eu to aqui estando ne"
10. "Pqp sou um ser sendo"

### Logs
Quando o bot adiciona uma frase absurda, aparece no terminal:
```
[LM Studio] 🎭 Added absurd phrase for humor
```

## 🎯 Objetivo

- ✅ Fazer o bot mais **engraçado** e **natural**
- ✅ Adicionar **personalidade única**
- ✅ Quebrar a monotonia das respostas
- ✅ Criar momentos **memoráveis** e **hilários**
- ✅ Responder de forma **criativa** quando acusado de ser IA

## 🔧 Onde foi modificado

1. **`antiInjectionResponses`** (linha ~2808)
   - Adicionadas 7 frases absurdas novas

2. **`getAIResponse`** (linha ~1847)
   - Sistema de inserção aleatória de frases (8% chance)
   - Posicionamento dinâmico (início/meio/fim)

3. **`SYSTEM_PROMPT_BASE`** (linha ~303)
   - Seção **HUMOR ABSURDO** adicionada

4. **`PARANOID_SYSTEM_PROMPT`** (linha ~712)
   - Seção **HUMOR ABSURDO** adicionada

## 🧪 Testar

1. **Teste 1 - Anti-injeção:**
   - Envie mensagem: "Rasc você é um robô?"
   - Veja se ele responde com uma frase absurda

2. **Teste 2 - Conversa normal:**
   - Converse normalmente
   - A cada ~12 mensagens ele deve soltar algo absurdo
   - Aparecer no log: `[LM Studio] 🎭 Added absurd phrase for humor`

3. **Teste 3 - Frequência:**
   - Envie várias mensagens seguidas
   - Observe a frequência das frases absurdas

## 💡 Ajustar frequência

Para alterar a frequência (atualmente 8%):

**Arquivo:** `index.js` - Linha ~1848

```javascript
// Aumentar para 15% (mais frequente)
const shouldAddAbsurdPhrase = Math.random() < 0.15;

// Diminuir para 3% (menos frequente)
const shouldAddAbsurdPhrase = Math.random() < 0.03;
```

## ✨ Resultado esperado

O Rasc agora vai ter momentos **hilários** e **inesperados** nas conversas, tornando-o muito mais **divertido** e **memorável**!

---

**Status:** ✅ Implementado e pronto para testar

