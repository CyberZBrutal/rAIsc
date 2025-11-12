# 🔥 Sistema de DMs Proativos - Documentação

## O que foi implementado

O bot agora pode **puxar conversa** no privado com membros aleatórios dos grupos que ele participa!

## Funcionalidades

### ✅ O que o sistema faz:

1. **Escolhe aleatoriamente** um membro de um grupo
2. **Envia DM proativo** com mensagens naturais:
   - Convites para beber
   - Convites para narguile
   - Convites para rolê/festa
   - Fofoca do grupo
   - Conversas casuais/amigáveis

3. **Proteções implementadas:**
   - ✅ Cooldown de **7 dias** por pessoa (não spam)
   - ✅ Não envia para o próprio bot
   - ✅ Não envia para o Rasc real (detecta por nome)
   - ✅ Frequência baixa: 3-6 horas (30% chance)
   - ✅ Log completo de todos DMs enviados

4. **Sistema de pesos:**
   - Convites (beber/narguile/rolê) = maior probabilidade
   - Fofoca = média probabilidade
   - Casual = menor probabilidade

## Como usar

### Ativar o sistema:

Mencione o bot no grupo e diga:
```
@Rasc ativar dm proativo
@Rasc ativar puxar assunto
@Rasc ativar pv aleatorio
```

O bot vai responder:
```
Tipo, ativei os DMs proativos ne
Vou puxar assunto com o pessoal dos grupos
Bora chamar pra beber e fofocar kkkk
```

### Desativar o sistema:

```
@Rasc desativar dm proativo
@Rasc desativar puxar assunto
@Rasc desativar pv aleatorio
```

O bot vai responder:
```
Blz, parei de puxar assunto no PV
Só vou responder quando me chamarem ne
```

## Exemplos de mensagens que o bot envia:

### 1. Convite para beber:
```
E ai João
Cola aqui pra beber
Bora chamar o pessoal do BONDE DOS FF! 02
```

### 2. Fofoca:
```
Tipo Maria
Tu viu aquela conversa no grupo?
Krl mano, que parada
```

### 3. Convite narguile:
```
Fala Pedro
Bora narguile hoje?
Chama os manos
```

### 4. Convite rolê:
```
Pqp Ana
Rolê hoje ne
Bora bora
```

## Arquivos criados

- `proactive_dm_log.json` - Log de todos os DMs enviados
  - Registra timestamp de cada DM
  - Usado para controlar cooldown de 7 dias

## Configurações (no código)

```javascript
// Frequência
- Primeiro DM: 1-2 horas após ativação
- Intervalo: 3-6 horas
- Chance por intervalo: 30%

// Cooldown
- 7 dias por pessoa (DM_COOLDOWN)

// Proteções
- Não envia para si mesmo
- Não envia para Rasc real
- Filtra participantes elegíveis
```

## Status padrão

✅ **ATIVADO por padrão** - inicia automaticamente quando o bot liga!

- Você pode desativar a qualquer momento com o comando
- Sistema seguro com cooldown de 7 dias e frequência baixa
- Log completo de todos os DMs enviados

## Logs e monitoramento

O sistema loga tudo no terminal:

```
[Proactive DM] 🔍 Analyzing group 'BONDE DOS FF! 02' with 15 members
[Proactive DM] ✅ Found 12 eligible participants
[Proactive DM] 🎯 Selected: João (5561999999999@c.us)
[Proactive DM] 📤 Sending to João: E ai João | Cola aqui pra beber | Bora chamar o pessoal do grupo
[Proactive DM] ✅ Successfully sent DM to João from group 'BONDE DOS FF! 02'
```

## Segurança anti-ban

- ✅ Frequência MUITO baixa
- ✅ Cooldown longo (7 dias)
- ✅ Mensagens naturais e contextualizadas
- ✅ Desativado por padrão
- ✅ Fácil de desativar se necessário

## Testar

1. Inicie o bot normalmente: `npm start`
2. Envie no grupo: `@Rasc ativar dm proativo`
3. Aguarde 1-2 horas para o primeiro DM (ou reduza o tempo no código para testar)
4. Monitore os logs no terminal

## Ajustar frequência (para testar mais rápido)

Edite `index.js` linha ~1455:

```javascript
// ORIGINAL (produção)
const firstDelay = (1 + Math.random()) * 60 * 60 * 1000; // 1-2 horas

// PARA TESTE (5 minutos)
const firstDelay = 5 * 60 * 1000; // 5 minutos
```

E linha ~1466:

```javascript
// ORIGINAL (produção)
}, (3 + Math.random() * 3) * 60 * 60 * 1000); // 3-6 horas

// PARA TESTE (10 minutos)
}, 10 * 60 * 1000); // 10 minutos
```

**Lembre-se de reverter após os testes!**

---

## Status atual

✅ Código implementado
⏳ Aguardando testes
🔒 Sem commit (você vai testar antes)

Bons testes! 🚀

