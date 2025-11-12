# 🎵 Pasta de Áudios

## 📁 Como Usar:

### 1. Coloque seus arquivos de áudio aqui

Exemplos:
- `susto.ogg` ✅ (recomendado)
- `musica_engracada.ogg` ✅
- `grito.mp3` ⚠️ (pode ter problemas)
- `meme.m4a` ✅

### 2. Use o comando no WhatsApp (PV do bot):

**Enviar 1 vez:**
```
#rasc:admin:audio:5561987654321:susto.ogg
```

**Enviar 5 vezes (SPAM):**
```
#rasc:admin:audio:5561987654321:susto.ogg:5
```

---

## ✅ Formatos Suportados:

- **OGG/OPUS** ✅ **RECOMENDADO** (melhor compatibilidade com WhatsApp)
- **MP3** ⚠️ (pode ter problemas, não recomendado)
- **M4A** ✅ (funciona bem)

💡 **Por que OGG?**
- WhatsApp usa OGG Opus internamente para mensagens de voz
- Melhor qualidade e compatibilidade
- Menos erros de "arquivo corrompido"

⚠️ **Arquivos pequenos** funcionam melhor (até 5-10 MB)

---

## 🎵 Como o Áudio é Enviado:

- ✅ Enviado como **mensagem de voz** no WhatsApp
- ✅ **Toca automaticamente** quando a pessoa abre
- ✅ Aparece como aqueles áudios com a **onda sonora**
- ✅ Pessoa **NÃO** precisa baixar (toca direto)

---

## 🔥 Modo SPAM:

Você pode enviar o **mesmo áudio múltiplas vezes**:

```
#rasc:admin:audio:5561987654321:susto.mp3:10
```

Isso envia 10 mensagens de voz do mesmo áudio! 😈

**Limite:** 1 a 20 envios por comando

**Delay:** 1.5 segundos entre cada envio

---

## 💡 Dicas:

### Áudio de Susto:
Baixe um áudio de susto, converta para OGG e coloque aqui como `susto.ogg`, depois:
```
#rasc:admin:audio:5561987654321:susto.ogg
```

### Música Engraçada:
```
#rasc:admin:audio:5561987654321:musica.ogg
```

### Bombardeio de Áudios:
```
#rasc:admin:audio:5561987654321:grito.ogg:15
```

### Converter Vídeo para Áudio OGG:
Se você tem um vídeo MP4 e quer extrair o áudio:
```bash
ffmpeg -i video.mp4 -vn -acodec libopus -b:a 64k -ar 48000 -ac 1 audio.ogg
```

---

## ⚠️ Importante:

- Arquivos devem estar **nesta pasta** (`audio_files/`)
- Nome do arquivo **sem espaços** (use `_` ou `-`)
- Use a **extensão** no comando: `.mp3`, `.ogg`, etc

---

## 📊 Exemplos de Nomes:

✅ **BOM:**
- `susto.ogg` ✅ (formato ideal)
- `musica_engracada.ogg` ✅
- `grito-alto.ogg` ✅
- `meme_audio.m4a` ✅

⚠️ **ACEITO MAS NÃO RECOMENDADO:**
- `susto.mp3` ⚠️ (pode ter problemas)

❌ **RUIM:**
- `susto engraçado.ogg` (tem espaço)
- `áudio.ogg` (tem acento - pode funcionar mas evite)
- `video.mp4` (não é áudio)

---

**Pronto para usar! Coloque seus arquivos OGG aqui! 🎵**

