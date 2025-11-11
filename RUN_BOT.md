# 🚀 How to Run the Bot

## Quick Start

### Step 1: Make sure LM Studio is running
- ✅ LM Studio should be open
- ✅ Model should be loaded
- ✅ Server should be started (port 1234)

### Step 2: Run the bot
```powershell
npm start
```

### Step 3: Scan QR Code
1. A QR code will appear in the terminal
2. Open **WhatsApp** on your phone
3. Go to **Settings > Linked Devices**
4. Tap **"Link a Device"**
5. Scan the QR code

### Step 4: Start Chatting!
- Send a direct message to yourself or a friend
- In group chats, use `@Rasc` to mention the bot
- Reply to bot messages to get responses

## Commands

**Start the bot:**
```powershell
npm start
```

**Test LM Studio connection:**
```powershell
npm test
```

**Run in development mode (auto-restart on changes):**
```powershell
npm run dev
```

## Troubleshooting

**Bot won't start?**
- Make sure LM Studio server is running
- Check if port 1234 is correct
- Run `npm test` to verify connection

**QR code not showing?**
- Delete `.wwebjs_auth` folder
- Restart the bot
- Make sure no other WhatsApp Web session is active

**Bot not responding?**
- Check console for errors
- Verify model name in `.env` matches LM Studio
- Make sure you're mentioning the bot in groups (`@Rasc`)

---

**That's it! Just run `npm start` and scan the QR code!** 🎉

