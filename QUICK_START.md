# 🚀 Quick Start Guide

## Step-by-Step Setup

### 1. Prerequisites Check ✅
- [x] Node.js installed (v18+)
- [x] LM Studio installed and running
- [x] Dependencies installed (`npm install` - already done!)

### 2. Start LM Studio Server

1. Open **LM Studio**
2. Load your model (**Llama 3.1 70B Instruct Q4_K_M** recommended)
3. Click **"Start Server"** button
4. Make sure it shows: `HTTP server listening on port 1234`
5. **Keep LM Studio running!**

### 3. Configure the Bot

Create `.env` file (copy from `.env.example`):

**Windows:**
```bash
copy .env.example .env
```

**Or manually create `.env` with:**
```env
LM_STUDIO_URL=http://localhost:1234/v1/chat/completions
MODEL_NAME=llama-3.1-70b-instruct
```

**Important:** Make sure `MODEL_NAME` matches your loaded model in LM Studio!

### 4. Start the Bot

```bash
npm start
```

### 5. Scan QR Code

1. A QR code will appear in the terminal
2. Open **WhatsApp** on your phone
3. Go to **Settings > Linked Devices**
4. Tap **"Link a Device"**
5. Scan the QR code

### 6. Test It!

Send a message to yourself or a friend. The bot will respond as Rasc Design!

## Troubleshooting

### ❌ "Cannot connect to LM Studio"
- Make sure LM Studio server is running
- Check if port 1234 is correct
- Verify model is loaded in LM Studio

### ❌ "Model not found"
- Check `.env` file - `MODEL_NAME` must match exactly
- Check LM Studio - what model name does it show?

### ❌ QR Code not appearing
- Delete `.wwebjs_auth` folder
- Restart the bot
- Make sure no other WhatsApp Web session is active

### ❌ Bot not responding
- Check console for errors
- Verify LM Studio is responding (check server logs)
- Make sure you're sending direct messages (not group chats by default)

## First Message Test

Try sending:
```
Eae mano, tudo bem?
```

Expected response (multiple short messages):
```
Opa mano!
Blz blz
Top demais
Kkkk
```

## Next Steps

- Test with different emotional states
- Try organizing an event
- See how it handles casual conversation
- Adjust settings in `index.js` if needed

---

**Ready to go!** 🎉

