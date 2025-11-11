# Tutorial Completo: Bot de WhatsApp com LM Studio

Este tutorial vai te guiar passo a passo para criar um bot de WhatsApp que usa modelos de linguagem locais através do LM Studio. O bot pode responder mensagens automaticamente, participar de grupos e manter conversas naturais usando IA.

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Requisitos](#requisitos)
3. [Instalação](#instalação)
4. [Configuração do LM Studio](#configuração-do-lm-studio)
5. [Configuração do Bot](#configuração-do-bot)
6. [Executando o Bot](#executando-o-bot)
7. [Personalizando o Bot](#personalizando-o-bot)
8. [Troubleshooting](#troubleshooting)
9. [Recursos Avançados](#recursos-avançados)

---

## 🎯 Visão Geral

Este projeto cria um bot de WhatsApp que:
- Conecta ao WhatsApp Web usando `whatsapp-web.js`
- Usa modelos de linguagem locais através do LM Studio (sem precisar de API paga)
- Responde mensagens automaticamente com personalidade customizável
- Participa de grupos e conversas
- Mantém histórico de conversas por chat
- Funciona 100% localmente (privacidade garantida)

### Como Funciona

1. **LM Studio**: Roda modelos de IA localmente na sua máquina
2. **Bot de WhatsApp**: Conecta ao WhatsApp Web e escuta mensagens
3. **Integração**: Quando recebe uma mensagem, o bot envia para o LM Studio e responde usando a personalidade configurada

---

## 📦 Requisitos

### Software Necessário

1. **Node.js** (versão 18 ou superior)
   - Download: https://nodejs.org/
   - Verificar instalação: `node --version`

2. **LM Studio** (versão mais recente)
   - Download: https://lmstudio.ai/
   - Gratuito e open-source

3. **Git** (opcional, mas recomendado)
   - Download: https://git-scm.com/

4. **Editor de Código** (recomendado: VS Code ou Cursor)
   - VS Code: https://code.visualstudio.com/
   - Cursor: https://cursor.sh/

### Requisitos de Hardware

#### Mínimos (Modelos Leves - Q4):
- **RAM**: 4GB (recomendado 6GB+)
- **Espaço em Disco**: 5GB livres (para modelos leves)
- **CPU**: Qualquer processador moderno (Intel i3/i5 ou AMD equivalente)
- **GPU**: Opcional (acelera muito, mas não é obrigatória)

#### Recomendados (Modelos Médios):
- **RAM**: 8GB (recomendado 12GB+)
- **Espaço em Disco**: 10GB livres
- **CPU**: Processador com 4+ cores
- **GPU**: NVIDIA com CUDA (acelera muito a inferência)

#### Ideais (Modelos Grandes):
- **RAM**: 16GB+ 
- **Espaço em Disco**: 20GB+ livres
- **GPU**: NVIDIA com 6GB+ VRAM (recomendado)

**💡 Para PCs mais humildes**: Use modelos quantizados Q4 (4-bit) que são muito mais leves e funcionam bem mesmo com pouca RAM!

---

## 🚀 Instalação

### Passo 1: Clonar/Baixar o Projeto

Se você tem o código em um repositório Git:
```bash
git clone <url-do-repositorio>
cd <nome-do-projeto>
```

Ou simplesmente extraia o arquivo ZIP do projeto na pasta desejada.

### Passo 2: Instalar Dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

Isso vai instalar todas as dependências necessárias:
- `whatsapp-web.js` - Cliente WhatsApp Web
- `axios` - Para fazer requisições HTTP ao LM Studio
- `dotenv` - Para gerenciar variáveis de ambiente
- `qrcode-terminal` - Para exibir QR code no terminal
- `puppeteer` - Para automação do navegador

### Passo 3: Verificar Instalação

Verifique se tudo foi instalado corretamente:

```bash
node --version
npm --version
```

---

## 🤖 Configuração do LM Studio

### Passo 1: Instalar e Abrir LM Studio

1. Baixe o LM Studio do site oficial: https://lmstudio.ai/
2. Instale e abra o aplicativo
3. Na primeira vez, ele vai pedir para você criar uma conta (gratuita)

### Passo 2: Baixar um Modelo de Linguagem

#### 🖥️ Escolhendo o Modelo Certo para seu PC

**Para PCs mais humildes (4-8GB RAM, sem GPU dedicada):**

Recomendamos modelos **quantizados** (Q4 ou Q5) que são otimizados para rodar com menos recursos:

1. **Phi-3 Mini (3.8B) - Q4**
   - Tamanho: ~2.5GB
   - RAM necessária: 4-6GB
   - Velocidade: Muito rápida
   - Qualidade: Boa para conversas casuais
   - Busque por: `Phi-3-mini-4k-instruct` ou `microsoft/Phi-3-mini-4k-instruct`

2. **TinyLlama (1.1B) - Q4**
   - Tamanho: ~700MB
   - RAM necessária: 2-4GB
   - Velocidade: Extremamente rápida
   - Qualidade: Básica, mas funcional
   - Busque por: `TinyLlama-1.1B-Chat` ou `TinyLlama/TinyLlama-1.1B-Chat-v1.0`

3. **Qwen2.5 1.5B - Q4**
   - Tamanho: ~1GB
   - RAM necessária: 3-5GB
   - Velocidade: Muito rápida
   - Qualidade: Surpreendentemente boa para o tamanho
   - Busque por: `Qwen2.5-1.5B-Instruct`

**Para PCs intermediários (8-16GB RAM):**

4. **Llama 3.2 3B - Q4**
   - Tamanho: ~2GB
   - RAM necessária: 6-8GB
   - Velocidade: Rápida
   - Qualidade: Excelente para o tamanho
   - Busque por: `llama-3.2-3b-instruct` ou `meta-llama/Llama-3.2-3B-Instruct`

5. **Mistral 7B - Q4**
   - Tamanho: ~4GB
   - RAM necessária: 8-12GB
   - Velocidade: Boa
   - Qualidade: Muito boa
   - Busque por: `mistral-7b-instruct` ou `mistralai/Mistral-7B-Instruct-v0.2`

**Para PCs mais potentes (16GB+ RAM ou com GPU):**

6. **Llama 3.1 8B - Q4**
   - Tamanho: ~5GB
   - RAM necessária: 12-16GB
   - Velocidade: Moderada
   - Qualidade: Excelente
   - Busque por: `llama-3.1-8b-instruct` ou `meta-llama/Llama-3.1-8B-Instruct`

#### 📥 Como Baixar

1. No LM Studio, vá para a aba **"Search"** ou **"Discover"**
2. Digite o nome do modelo na busca (ex: "Phi-3 mini" ou "TinyLlama")
3. **IMPORTANTE**: Procure pela versão **Q4** ou **Q5** (quantizada) - são muito mais leves!
4. Clique em **"Download"** no modelo escolhido
5. Aguarde o download completar

**💡 Dica**: Se você não tem certeza do seu PC, comece com **Phi-3 Mini** ou **TinyLlama**. Se funcionar bem, pode tentar modelos maiores depois.

### Passo 3: Carregar o Modelo

1. Vá para a aba **"Chat"** ou **"Local Server"**
2. Selecione o modelo que você baixou
3. Clique em **"Load Model"** ou **"Start Server"**
4. Aguarde o modelo carregar na memória

### Passo 4: Iniciar o Servidor Local

1. No LM Studio, vá para a aba **"Local Server"**
2. Clique em **"Start Server"**
3. Anote a URL e porta (geralmente `http://localhost:1234`)
4. **IMPORTANTE**: Deixe o LM Studio rodando enquanto o bot estiver ativo!

### Passo 5: Testar a Conexão (Opcional)

Você pode testar se o LM Studio está funcionando executando:

```bash
npm run test
```

Isso vai fazer uma requisição de teste e mostrar o modelo carregado.

---

## ⚙️ Configuração do Bot

### Passo 1: Criar Arquivo .env

Na raiz do projeto, crie um arquivo chamado `.env` (sem extensão):

```bash
# Windows (PowerShell)
New-Item .env

# Linux/Mac
touch .env
```

### Passo 2: Configurar Variáveis de Ambiente

Abra o arquivo `.env` e adicione:

```env
# URL do LM Studio (padrão: http://localhost:1234)
LM_STUDIO_URL=http://localhost:1234/v1/chat/completions

# Nome do modelo (opcional - será auto-detectado se não especificado)
# MODEL_NAME=meta-llama-3.1-8b-instruct
```

**Nota**: O nome do modelo geralmente é auto-detectado. Se você quiser forçar um modelo específico, descomente a linha `MODEL_NAME` e coloque o nome exato do modelo.

### Passo 3: Personalizar o Sistema Prompt (Opcional)

O arquivo `index.js` contém uma variável `SYSTEM_PROMPT` que define a personalidade do bot. Você pode editá-la para criar diferentes personalidades.

Localize a linha que começa com:
```javascript
const SYSTEM_PROMPT = `Você é...
```

E customize conforme sua necessidade. Exemplos:

**Bot Casual:**
```javascript
const SYSTEM_PROMPT = `Você é uma pessoa casual e descontraída. Fala de forma natural, usa gírias e é sempre amigável.`;
```

**Bot Profissional:**
```javascript
const SYSTEM_PROMPT = `Você é um assistente profissional e educado. Sempre ajuda de forma clara e objetiva.`;
```

**Bot Engraçado:**
```javascript
const SYSTEM_PROMPT = `Você é engraçado e sempre faz piadas. Mantém o clima leve e divertido.`;
```

---

## 🎮 Executando o Bot

### Passo 1: Certifique-se que o LM Studio está rodando

1. Abra o LM Studio
2. Carregue um modelo
3. Inicie o servidor local (aba "Local Server" → "Start Server")

### Passo 2: Iniciar o Bot

No terminal, na pasta do projeto, execute:

```bash
npm start
```

Ou para modo desenvolvimento (reinicia automaticamente ao salvar):

```bash
npm run dev
```

### Passo 3: Escanear QR Code

1. O bot vai exibir um QR code no terminal
2. Abra o WhatsApp no seu celular
3. Vá em **Configurações** → **Aparelhos conectados** → **Conectar um aparelho**
4. Escaneie o QR code exibido no terminal
5. Aguarde a conexão ser estabelecida

### Passo 4: Verificar se está funcionando

Você verá mensagens no terminal como:
```
[Bot] Starting WhatsApp bot...
[Config] ✅ Detected model: meta-llama-3.1-8b-instruct
[WhatsApp] Client is ready!
[Bot] Bot is now active! 🚀
```

### Passo 5: Testar o Bot

Envie uma mensagem para o número do bot ou mencione ele em um grupo. Ele deve responder automaticamente!

---

## 🎨 Personalizando o Bot

### Personalidade do Bot

Edite a variável `SYSTEM_PROMPT` no arquivo `index.js` para definir como o bot se comporta:

```javascript
const SYSTEM_PROMPT = `Você é [nome], [idade] anos. [descrição da personalidade].

CARACTERÍSTICAS:
- [trait 1]
- [trait 2]
- [trait 3]

ESTILO DE MENSAGENS:
- Mensagens curtas e casuais
- Usa gírias: "mano", "blz", "top"
- Sempre responde de forma natural

...`;
```

### Comportamento em Grupos

O bot pode:
- Responder quando mencionado (`@bot`)
- Responder quando alguém responde uma mensagem dele
- Participar automaticamente de conversas (configurável)
- Enviar mensagens autônomas periodicamente

Para ajustar, procure por `autonomousMessageInterval` e `shouldChimeInGroup` no código.

### Modo Paranoico (Exemplo de Feature Customizável)

O código inclui um exemplo de "modo paranoico" que pode ser ativado com comandos. Você pode criar seus próprios modos ou features seguindo esse padrão.

---

## 🔧 Troubleshooting

### Problema: Bot não conecta ao WhatsApp

**Solução:**
1. Delete a pasta `.wwebjs_auth` na raiz do projeto
2. Reinicie o bot
3. Escaneie o QR code novamente

```bash
# Windows
Remove-Item -Recurse -Force .wwebjs_auth

# Linux/Mac
rm -rf .wwebjs_auth
```

### Problema: Erro ao conectar ao LM Studio

**Solução:**
1. Verifique se o LM Studio está rodando
2. Verifique se o servidor local está iniciado (aba "Local Server")
3. Teste a conexão: `npm run test`
4. Verifique se a URL no `.env` está correta

### Problema: Modelo não detectado

**Solução:**
1. Certifique-se que um modelo está carregado no LM Studio
2. Especifique o nome do modelo manualmente no `.env`:
   ```env
   MODEL_NAME=nome-exato-do-modelo
   ```
3. Para descobrir o nome exato, execute `npm run test`

### Problema: Chrome/Puppeteer travando

**Solução:**
1. Feche todos os processos do Chrome:
   ```bash
   # Windows (PowerShell)
   Get-Process chrome | Stop-Process -Force
   Get-Process node | Where-Object {$_.Path -like "*nodejs*"} | Stop-Process -Force
   ```
2. Reinicie o bot
3. Se persistir, reinstale puppeteer:
   ```bash
   npm install puppeteer --force
   ```

### Problema: Bot não responde

**Solução:**
1. Verifique os logs no terminal para erros
2. Certifique-se que o LM Studio está respondendo (teste com `npm run test`)
3. Verifique se o bot está em grupos ou se você mencionou ele
4. Para mensagens diretas, o bot sempre responde

### Problema: Respostas muito lentas

**Solução:**
1. Use um modelo menor e quantizado (Q4):
   - Para PCs humildes: Phi-3 Mini (3.8B) ou TinyLlama (1.1B)
   - Para PCs intermediários: Llama 3.2 3B ou Mistral 7B Q4
2. Reduza `max_tokens` no código (procure por `max_tokens: 250` e diminua para 150-200)
3. Use GPU se disponível (configurar no LM Studio → Settings → GPU)
4. Feche outros programas pesados
5. Reduza o contexto de conversa (procure por `history.slice(-8)` e mude para `-4` ou `-6`)
6. No LM Studio, ajuste os parâmetros:
   - Reduza `Context Length` para 2048 ou 4096
   - Use `n_threads` igual ao número de cores do seu CPU

### Problema: Memória RAM insuficiente

**Solução:**
1. **Use modelos ultra-leves quantizados Q4**:
   - TinyLlama 1.1B (~700MB) - funciona com 2-4GB RAM
   - Phi-3 Mini 3.8B (~2.5GB) - funciona com 4-6GB RAM
   - Qwen2.5 1.5B (~1GB) - funciona com 3-5GB RAM
2. Feche outros programas (navegador, jogos, etc.)
3. Reduza o contexto de conversa (procure por `history.slice(-8)` e mude para `-4`)
4. No LM Studio, vá em Settings e reduza:
   - `Context Length` para 2048 ou menos
   - Desative GPU se não tiver VRAM suficiente
5. Reinicie o computador antes de rodar o bot (libera RAM)
6. Use Windows em modo de economia de energia (libera recursos)

---

## 🚀 Recursos Avançados

### Histórico de Conversas

O bot mantém histórico por chat. Para ajustar quantas mensagens são lembradas:

```javascript
// No código, procure por:
conversationHistory.set(chatId, history.slice(-30));
// Mude -30 para o número desejado
```

### Mensagens Autônomas

O bot pode enviar mensagens automaticamente em grupos. Para configurar:

```javascript
// Procure por: startAutonomousMessaging
// Ajuste os intervalos de tempo
```

### Filtros de Mensagens

Você pode adicionar filtros para ignorar certos tipos de mensagens ou palavras. Procure por `client.on('message')` e adicione suas condições.

### Múltiplas Personalidades

Você pode criar diferentes personalidades e alternar entre elas. Crie múltiplas variáveis `SYSTEM_PROMPT` e use condicionais para alternar.

### Integração com Outras APIs

O código pode ser estendido para usar outras APIs além do LM Studio. Basta modificar a função `getAIResponse`.

---

## 📚 Estrutura do Projeto

```
projeto/
├── index.js              # Código principal do bot
├── package.json          # Dependências e scripts
├── .env                  # Variáveis de ambiente (criar você)
├── .wwebjs_auth/         # Autenticação WhatsApp (gerado automaticamente)
├── node_modules/         # Dependências instaladas
├── test-lm-studio.js     # Script de teste do LM Studio
└── README.md             # Documentação adicional
```

---

## 🔒 Privacidade e Segurança

- **100% Local**: Tudo roda na sua máquina, nenhum dado é enviado para servidores externos
- **WhatsApp Web**: Usa a mesma conexão que o WhatsApp Web do navegador
- **LM Studio**: Modelos rodam localmente, sem internet necessária após download
- **Histórico**: Fica apenas na sua máquina

---

## 💡 Dicas Finais

1. **Para PCs humildes**: Comece com modelos ultra-leves Q4:
   - **TinyLlama 1.1B** ou **Phi-3 Mini 3.8B** são perfeitos para começar
   - Se funcionar bem, pode tentar modelos maiores depois
   - Sempre use versões **Q4** (quantizadas) - são muito mais leves!

2. **Otimização para PCs fracos**:
   - Feche programas desnecessários antes de rodar
   - Use `max_tokens: 150` ao invés de 250 (respostas mais curtas = mais rápido)
   - Reduza contexto para 4-6 mensagens ao invés de 8
   - Configure o LM Studio para usar CPU ao invés de GPU se não tiver VRAM suficiente

3. **Ajuste a personalidade gradualmente**: Teste pequenas mudanças no `SYSTEM_PROMPT`

4. **Monitore os logs**: O terminal mostra tudo que está acontecendo e pode indicar problemas de memória

5. **Use modo dev**: `npm run dev` reinicia automaticamente ao salvar mudanças

6. **Backup do `.env`**: Mantenha backup das suas configurações

7. **Teste primeiro**: Use `npm run test` antes de iniciar o bot para verificar se o modelo está carregado corretamente

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique os logs no terminal
2. Consulte a seção Troubleshooting acima
3. Verifique a documentação do LM Studio: https://lmstudio.ai/docs
4. Verifique a documentação do whatsapp-web.js: https://github.com/pedroslopez/whatsapp-web.js

---

## 🎉 Pronto!

Agora você tem um bot de WhatsApp funcionando com IA local! Experimente, customize e divirta-se!

**Lembre-se**: 
- Mantenha o LM Studio rodando enquanto o bot estiver ativo
- O bot precisa estar conectado ao WhatsApp Web
- Modelos maiores = respostas melhores, mas mais lentas

Boa sorte! 🚀

