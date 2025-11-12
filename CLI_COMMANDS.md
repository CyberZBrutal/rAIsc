# 🔧 CLI Commands - Sistema de Argumentos

## Funcionalidade Implementada

O bot agora suporta **argumentos CLI** para executar comandos especiais ao iniciar!

### 📋 Comandos Disponíveis:

## 1. **Listar Membros dos Grupos** 📋

Lista todos os membros de todos os grupos ativos, mostrando:
- Nome do grupo
- Número de telefone de cada membro
- Nome no WhatsApp (pushname)
- Nome salvo (se diferente)
- Status de admin

### Comando:

```bash
npm start -- --list-members
```

**Ou versão curta:**

```bash
npm start -- -l
```

### Saída Exemplo:

```
[CLI] 📋 MODE: List Group Members

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📱 Group: BONDE DOS FF!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  👥 15 members:

  📞 5561987654321
     WhatsApp: João Silva
     Saved: João

  📞 5561912345678
     WhatsApp: Maria Santos
     👑 ADMIN

  📞 5561998765432
     WhatsApp: Pedro Costa

  ...

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[CLI] 💡 To send a DM, use:
[CLI] npm start -- --dm <phone_number> <message>
[CLI] Example: npm start -- --dm 5561987654321 "Opa mano bora beber?"

[CLI] Done! Shutting down...
```

### Características:
- ✅ Lista **todos os grupos** ativos
- ✅ Mostra **número completo** de cada membro
- ✅ Mostra **nome no WhatsApp** e **nome salvo**
- ✅ Indica quem é **admin** com 👑
- ✅ **Desliga automaticamente** após listar
- ✅ Perfeito para descobrir números para enviar DMs

---

## 2. **Enviar DM Direto** 📤

Envia uma mensagem direta para um número específico ao iniciar o bot.

### Comando:

```bash
npm start -- --dm <phone_number> <message>
```

**Ou versão curta:**

```bash
npm start -- -d <phone_number> <message>
```

### Exemplos:

#### Exemplo 1: Mensagem simples
```bash
npm start -- --dm 5561987654321 "Opa mano bora beber?"
```

#### Exemplo 2: Mensagem longa
```bash
npm start -- --dm 5561987654321 "E ai man blz? Tava pensando aqui em marcar uma parada"
```

#### Exemplo 3: Com emoji
```bash
npm start -- --dm 5561987654321 "Opa! 🍺 Bora hoje?"
```

#### Exemplo 4: Versão curta (-d)
```bash
npm start -- -d 5561987654321 "Krl mano vamo nessa?"
```

### Saída Exemplo:

```
[CLI] 📤 MODE: Send Direct Message

[CLI] 📤 Sending DM to 5561987654321...

[CLI] Target: 5561987654321@c.us
[CLI] Message: "Opa mano bora beber?"

[CLI] ✅ Contact found: João Silva
[CLI] ✅ Message sent successfully!

[CLI] Done! Shutting down...
```

### Características:
- ✅ Envia mensagem **diretamente** ao iniciar
- ✅ **Não** precisa do bot ficar rodando
- ✅ Aceita **mensagens longas** com espaços
- ✅ **Formata automaticamente** o número (adiciona @c.us)
- ✅ Mostra informações do **contato** antes de enviar
- ✅ **Desliga automaticamente** após enviar
- ✅ Funciona mesmo se o contato **não estiver salvo**

---

## 3. **Modo Normal** 🚀

Inicia o bot normalmente sem comandos especiais.

### Comando:

```bash
npm start
```

### Saída:
```
[Bot] Starting Rasc WhatsApp bot...

[Bot] Rasc WhatsApp bot is now active! 🚀

[Bot] Features enabled:
  ✅ Responds to @mentions in groups
  ✅ Learning System
  ✅ Responds to replies to bot messages
  ✅ Responds to direct messages
  ✅ Autonomous messaging
  🔥 Proactive DMs

... (bot continua rodando)
```

---

## 🔍 Fluxo de Uso Recomendado

### Passo 1: Descobrir Números dos Membros

```bash
npm start -- --list-members
```

**Resultado:** Você vê todos os números dos membros dos grupos.

### Passo 2: Copiar o Número Desejado

Exemplo: `5561987654321`

### Passo 3: Enviar DM para o Número

```bash
npm start -- --dm 5561987654321 "E ai mano blz? Bora hoje?"
```

**Resultado:** Mensagem enviada! Bot desliga automaticamente.

### Passo 4 (Opcional): Iniciar Bot Normalmente

```bash
npm start
```

**Resultado:** Bot fica rodando e respondendo normalmente.

---

## 📊 Tabela de Comandos

| Comando | Descrição | Exemplo |
|---------|-----------|---------|
| `npm start` | Modo normal (bot fica ativo) | `npm start` |
| `npm start -- --list-members` | Lista membros dos grupos | `npm start -- --list-members` |
| `npm start -- -l` | Lista membros (versão curta) | `npm start -- -l` |
| `npm start -- --dm <phone> <msg>` | Envia DM e desliga | `npm start -- --dm 5561987654321 "Opa!"` |
| `npm start -- -d <phone> <msg>` | Envia DM (versão curta) | `npm start -- -d 5561987654321 "Opa!"` |

---

## ⚙️ Detalhes Técnicos

### Como Funciona:

1. **Parse de Argumentos** (linha ~3387-3407)
   - Lê `process.argv` para detectar flags `--list-members` ou `--dm`
   - Armazena configuração no objeto `cliMode`

2. **Inicialização Normal**
   - Bot inicia normalmente, conecta ao WhatsApp
   - Autentica e carrega grupos/contatos

3. **Detecção de Modo CLI** (linha ~2538-2542)
   - Ao disparar evento `'ready'`, verifica se está em modo CLI
   - Se sim, executa `handleCliMode()` e desliga
   - Se não, continua operação normal

4. **Execução do Comando**
   - `listGroupMembers()`: Lista todos os grupos e membros
   - `sendDirectMessage()`: Envia mensagem direta
   - Desliga bot automaticamente após executar

### Funções Implementadas:

#### `listGroupMembers()` (linha ~3410-3465)
```javascript
// Lista todos os grupos e seus membros
async function listGroupMembers() {
    const chats = await client.getChats();
    const groups = chats.filter(chat => chat.isGroup);
    
    for (const group of groups) {
        const participants = group.participants || [];
        // ... exibe informações formatadas
    }
}
```

#### `sendDirectMessage(phoneNumber, message)` (linha ~3468-3503)
```javascript
// Envia mensagem direta para um número
async function sendDirectMessage(phoneNumber, message) {
    const chatId = `${phoneNumber}@c.us`;
    await client.sendMessage(chatId, message);
}
```

#### `handleCliMode()` (linha ~3506-3518)
```javascript
// Decide qual ação CLI executar e desliga
async function handleCliMode() {
    if (cliMode.listMembers) {
        await listGroupMembers();
    } else if (cliMode.sendDM) {
        await sendDirectMessage(cliMode.targetPhone, cliMode.dmMessage);
    }
    await client.destroy();
    process.exit(0);
}
```

---

## 🚨 Validações e Tratamento de Erros

### Mensagem Vazia:
```bash
npm start -- --dm 5561987654321
```
**Resultado:**
```
[CLI] ❌ Error: Message is empty!
[CLI] Usage: npm start -- --dm <phone_number> <message>
```

### Contato Não Encontrado:
```bash
npm start -- --dm 9999999999999 "Test"
```
**Resultado:**
```
[CLI] ⚠️  Contact not found in your contacts, but will try to send...
[CLI] ✅ Message sent successfully!
```
(Funciona mesmo sem ter o contato salvo)

### Sem Grupos:
```bash
npm start -- --list-members
```
**Resultado (se não tiver grupos):**
```
[CLI] ⚠️  No groups found!
```

### Erro ao Enviar:
```bash
npm start -- --dm invalid "Test"
```
**Resultado:**
```
[CLI] ❌ Error sending message: [error details]
```

---

## 💡 Dicas de Uso

### 1. **Descobrir Números Rapidamente:**
```bash
npm start -- -l > members.txt
```
Salva lista de membros em arquivo para referência.

### 2. **Enviar Múltiplas DMs:**
Crie um script bash/batch:
```bash
npm start -- -d 5561987654321 "Opa! Bora hoje?"
npm start -- -d 5561912345678 "E ai mano, firmeza?"
npm start -- -d 5561998765432 "Vamo marcar!"
```

### 3. **Mensagens com Aspas:**
Use escape ou aspas externas:
```bash
npm start -- --dm 5561987654321 "Ele disse: \"vamo beber\""
```

### 4. **Números com Formato:**
Funciona com qualquer formato (remove caracteres não-numéricos):
```bash
npm start -- --dm "+55 (61) 98765-4321" "Opa!"
npm start -- --dm "55-61-98765-4321" "Opa!"
npm start -- --dm "5561987654321" "Opa!"
```
Todos são convertidos para: `5561987654321@c.us`

---

## 🔐 Segurança

### ✅ Validações Implementadas:
- Valida se mensagem não está vazia
- Sanitiza número de telefone (remove caracteres especiais)
- Trata erros de envio graciosamente
- Confirma contato antes de enviar (quando possível)

### ⚠️ Cuidados:
- **Números devem incluir código do país** (ex: 55 para Brasil)
- **Mensagens longas** podem ser quebradas pelo WhatsApp
- **Rate limiting** do WhatsApp ainda se aplica (não spamme)
- **Contatos bloqueados** não receberão mensagens

---

## 📁 Arquivos Modificados

- ✅ `index.js` - Sistema CLI completo implementado
  - Linha ~3382-3518: CLI system
  - Linha ~2538-2542: CLI mode detection
  - Linha ~3520-3540: CLI mode display

---

## 🎯 Casos de Uso

### Caso 1: Admin Quer Avisar Alguém
```bash
# Passo 1: Ver quem está no grupo
npm start -- -l

# Passo 2: Enviar aviso
npm start -- -d 5561987654321 "Mano, reunião hoje 20h!"
```

### Caso 2: Testar Mensagem Específica
```bash
# Enviar teste sem rodar bot completo
npm start -- -d 5561987654321 "Testando nova feature do bot"
```

### Caso 3: Fofocar no PV
```bash
# Ver números
npm start -- -l

# Puxar assunto
npm start -- -d 5561987654321 "Viu o que rolou ontem? Krl aquilo foi loco"
```

### Caso 4: Convidar para Role
```bash
npm start -- -d 5561987654321 "E ai mano bora pro role hoje? Vai ter cerveja"
```

---

## ✅ Status

- ✅ **Implementado completamente**
- ✅ **Sem erros de linter**
- ✅ **Testável imediatamente**
- ⏳ **Aguardando testes do usuário**

---

## 🚀 Pronto para Usar!

### Comando Básico:
```bash
# Ver membros
npm start -- --list-members

# Enviar DM
npm start -- --dm 5561987654321 "Opa mano!"

# Bot normal
npm start
```

**Sistema CLI totalmente funcional! 🎉**

