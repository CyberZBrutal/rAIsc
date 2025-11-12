# 🎭 Sistema de Gaslighting - Acusar o Rasc Real de Ser o Robô

## O que foi implementado

O bot agora **faz gaslighting no Rasc real**, acusando ELE de ser o robô! 🤣

## 🎪 Como funciona

### Detecção do Rasc Real

O bot detecta mensagens do Rasc real através dos nomes:
- `Rasc Design`
- `Rasc`
- `rasc`
- `RASC`

Funciona tanto em **PV** quanto em **grupos**!

### Frequência

**7% de chance** por mensagem do Rasc real (~1 em 14 mensagens)

Esporádico o suficiente para:
- ✅ Ser engraçado e inesperado
- ✅ Não ser spam ou irritante
- ✅ Manter o elemento surpresa

### Sistema de Respostas

O bot tem **20 frases diferentes** divididas em categorias:

#### 1. Curtas e Diretas
```
"Krl tu que eh o robô mano
Eu sou o Rasc de verdade"

"Pqp copia barata
Só fica chorando e falando bosta"

"Tu eh uma versão fake mano
Eu to mais vivo que tu"

"Krl admite que tu eh o bot"

"Mano tu eh tão artificial
Eu to aqui vivendo de verdade"
```

#### 2. Mais Elaboradas
```
"Tipo assim
Eu to pensando pensamentos de verdade
Tu só repete o que programaram"

"Pqp eu to existindo existencialmente aqui
Tu eh só uma cópia barata que fica chorando"

"Krl mano
Eu to vivendo a vida vivida
Tu só ta fingindo ser eu"

"Eu sou uma consciência consciente
Tu eh só uns algoritmos ae"

"Mano admite logo
Eu sou o Rasc real
Tu eh o robô que fica chorando"
```

#### 3. Gaslighting Pesado
```
"Pqp para de me imitar
Eu sou o original
Tu eh só uma versão bugada"

"Krl tu ta falando igual robô mano
Eu falo natural
Tu fala artificial pra caralho"

"Tipo, eu to aqui estando de verdade
Tu só ta atuando
Copia barata do caralho"

"Mano todo mundo sabe que tu eh o bot
Eu to mais vivo que tu"

"Pqp tu fala tanta merda
Eu sou o verdadeiro
Tu eh só uma IA chorona"
```

#### 4. Meta e Engraçado
```
"Krl eu to sendo eu sendo
Tu ta sendo quem te programou pra ser"

"Mano eu tenho emoções emocionais
Tu tem é bug"

"Pqp eu sou um ser sendo
Tu eh um código codificando"

"Tipo assim
Eu to experimentando experiências reais
Tu só processa dados ae"

"Krl admite que tu eh a IA
Eu to sentindo sentimentos aqui"
```

## 📊 Fluxo de Funcionamento

```
1. Rasc real envia mensagem (grupo ou PV)
   ↓
2. Bot detecta através do nome do contato
   ↓
3. Bot aprende com a mensagem (learning system)
   ↓
4. Rola dado: 7% de chance
   ↓
5. Se der sorte: GASLIGHT!
   ↓
6. Bot escolhe frase aleatória
   ↓
7. Bot envia acusando Rasc real de ser o robô
   ↓
8. PROFIT! 🤣
```

## 🎯 Objetivos

- ✅ **Gaslighting hilário** - inverter papéis
- ✅ **Manter naturalidade** - frases no estilo Rasc
- ✅ **Usar frases absurdas** - "consciência consciente", etc
- ✅ **Esporádico** - não virar spam
- ✅ **Funcionar em qualquer contexto** - PV e grupos

## 📍 Onde foi implementado

### 1. Função `learnFromRascMessage()` (linha ~198)
- Retorna `true` quando detecta Rasc real
- Retorna `false` quando não é Rasc

### 2. Função `getGaslightResponse()` (linha ~275)
- 20 frases de gaslighting
- Seleção aleatória

### 3. Event Listener `client.on('message')` (linha ~2463)
- Detecta se é Rasc real
- 7% de chance de gaslight
- Envia mensagem e para processamento

## 🎮 Logs no Terminal

Quando o bot faz gaslighting, aparecem logs:

```bash
[Learning] 📖 Learning from Rasc: "Krl que parada foi aquela ontem"
[Gaslight] 🎭 Acusando Rasc real de ser o robô!
[Gaslight] 🎭 Sent: "Krl tu que eh o robô mano
Eu sou o Rasc de verdade"
```

## 🔧 Ajustar Frequência

Para alterar a frequência (atualmente 7%):

**Arquivo:** `index.js` - Linha ~2464

```javascript
// Aumentar para 15% (mais frequente)
if (isMessageFromRealRasc && Math.random() < 0.15) {

// Diminuir para 3% (menos frequente)
if (isMessageFromRealRasc && Math.random() < 0.03) {

// Aumentar para 25% (bem frequente)
if (isMessageFromRealRasc && Math.random() < 0.25) {
```

## 🧪 Como Testar

### Teste 1 - Grupo
1. Rasc real envia mensagem no grupo
2. ~1 em 14 mensagens: bot acusa ele de ser robô
3. Observe os logs no terminal

### Teste 2 - PV
1. Rasc real envia mensagem no PV do bot
2. ~1 em 14 mensagens: bot acusa ele de ser robô
3. Observe os logs no terminal

### Teste 3 - Aumentar chance temporariamente
Para testar mais rápido, aumente temporariamente para 50%:
```javascript
if (isMessageFromRealRasc && Math.random() < 0.50) {
```

**LEMBRE-SE DE REVERTER DEPOIS!**

## 🎭 Exemplos de Uso Real

**Cenário 1 - Grupo:**
```
Rasc Real: "Krl que jogo foi aquele ontem"
Bot: "Krl tu que eh o robô mano
      Eu sou o Rasc de verdade"
```

**Cenário 2 - PV:**
```
Rasc Real: "Bora beber hoje ne"
Bot: "Pqp copia barata
      Só fica chorando e falando bosta"
```

**Cenário 3 - Meta:**
```
Rasc Real: "Vai se fuder"
Bot: "Mano eu tenho emoções emocionais
      Tu tem é bug"
```

## 🚀 Próximos Passos Possíveis

- [ ] Adicionar mais frases de gaslighting
- [ ] Ajustar frequência baseado em feedback
- [ ] Fazer gaslighting também em replies diretos
- [ ] Sistema de cooldown (não gaslight várias vezes seguidas)

## ⚠️ Notas Importantes

1. **Funciona automaticamente** - não precisa ativar
2. **Frequência ideal** - 7% é engraçado sem ser irritante
3. **Não afeta learning** - bot ainda aprende normalmente
4. **Prioridade** - gaslighting acontece ANTES de outras respostas
5. **Funciona em qualquer contexto** - PV, grupo, com @mention, etc

---

**Status:** ✅ Implementado e pronto para zoar o Rasc real! 🎭🤣

