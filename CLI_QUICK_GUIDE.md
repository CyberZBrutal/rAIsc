# 🚀 Guia Rápido - Comandos CLI

## 🎯 Comandos Essenciais

### 1️⃣ **Listar Membros dos Grupos** 📋

Ver todos os números de telefone dos membros:

```bash
npm start -- --list-members
```

**Ou versão curta:**
```bash
npm start -- -l
```

**Resultado:**
- Lista todos os grupos
- Mostra número de cada membro
- Mostra nome no WhatsApp e nome salvo
- Indica quem é admin (👑)
- Bot **desliga automaticamente** após listar

---

### 2️⃣ **Enviar DM Direto** 📤

Enviar mensagem para alguém ao iniciar:

```bash
npm start -- --dm <numero> <mensagem>
```

**Exemplos:**

```bash
# Exemplo 1: Mensagem simples
npm start -- --dm 5561987654321 "Opa mano bora beber?"

# Exemplo 2: Mensagem longa
npm start -- --dm 5561987654321 "E ai man blz? Tava pensando em marcar role"

# Exemplo 3: Versão curta (-d)
npm start -- -d 5561987654321 "Krl vamo nessa?"
```

**Resultado:**
- Envia mensagem diretamente
- Mostra info do contato
- Bot **desliga automaticamente** após enviar

---

### 3️⃣ **Bot Normal** 🤖

Iniciar bot normalmente (fica rodando):

```bash
npm start
```

---

## 💡 Fluxo de Uso

### Descobrir Números → Enviar DM:

```bash
# Passo 1: Ver membros dos grupos
npm start -- --list-members

# Passo 2: Copiar número desejado (ex: 5561987654321)

# Passo 3: Enviar DM
npm start -- --dm 5561987654321 "Opa mano, bora hoje?"
```

---

## 📊 Tabela Rápida

| Comando | O que faz | Exemplo |
|---------|-----------|---------|
| `npm start` | Bot normal | `npm start` |
| `npm start -- -l` | Lista membros | `npm start -- -l` |
| `npm start -- -d <numero> <msg>` | Envia DM | `npm start -- -d 5561987654321 "Opa!"` |

---

## 🎯 Use Cases

### 🍺 Chamar pro Role:
```bash
npm start -- -d 5561987654321 "E ai mano bora beber hoje?"
```

### 💬 Puxar Assunto:
```bash
npm start -- -d 5561987654321 "Viu aquela parada? Krl foi loco"
```

### 📢 Avisar Alguém:
```bash
npm start -- -d 5561987654321 "Mano reunião hoje 20h!"
```

### 🔍 Ver Quem Está no Grupo:
```bash
npm start -- -l
```

---

## ⚠️ Lembre-se:

- ✅ Número deve ter **código do país** (ex: 55 para Brasil)
- ✅ Funciona mesmo sem contato salvo
- ✅ Bot **desliga automaticamente** nos modos CLI
- ✅ Para bot ficar rodando, use apenas `npm start`

---

## 🚀 Pronto!

**Agora você pode:**
1. Ver membros: `npm start -- -l`
2. Mandar DM: `npm start -- -d <numero> <msg>`
3. Bot normal: `npm start`

**Sistema CLI totalmente funcional! 🎉**

---

**Documentação completa:** Veja `CLI_COMMANDS.md`

