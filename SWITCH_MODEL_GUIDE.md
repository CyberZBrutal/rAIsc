# Quick Guide: Switching Models in LM Studio

## Simple Answer: **Yes, just switching in LM Studio works!** But you need to update the model name.

## Steps:

### 1. Load New Model in LM Studio
1. Open LM Studio
2. Go to **"Chat"** tab
3. Click the model dropdown at the top
4. Select your new model (e.g., "llama-3.1-8b-instruct")
5. Make sure **"Start Server"** is running (bottom left)

### 2. Find the Exact Model Name
LM Studio might use a slightly different name than the download name. To find it:

**Option A: Use the test script**
```bash
npm run test
# or
node test-lm-studio.js
```
This will show you the exact model ID that LM Studio is using.

**Option B: Check LM Studio Chat tab**
- Look at the model name shown in the dropdown when you select it
- It might be something like: `llama-3.1-8b-instruct-q4_k_m` or just `llama-3.1-8b-instruct`

### 3. Update Model Name

**Option A: Create/Update `.env` file** (Recommended)
Create a `.env` file in the project root:
```env
MODEL_NAME=llama-3.1-8b-instruct
LM_STUDIO_URL=http://localhost:1234/v1/chat/completions
```

**Option B: Update code directly**
Edit `index.js` line 12:
```javascript
const MODEL_NAME = process.env.MODEL_NAME || 'llama-3.1-8b-instruct'; // Change this
```

### 4. Restart the Bot
```bash
npm start
```

## Common Model Names

When you download these models, LM Studio might use these names:

- **Llama 3.1 8B**: `llama-3.1-8b-instruct` or `llama-3.1-8b-instruct-q4_k_m`
- **Llama 3.1 13B**: `llama-3.1-13b-instruct` or `llama-3.1-13b-instruct-q4_k_m`
- **Llama 3.2 3B**: `llama-3.2-3b-instruct` or `llama-3.2-3b-instruct-q4_k_m`
- **Mistral 7B**: `mistral-7b-instruct-v0.3` or similar
- **Sabia 2.0**: `sabia-2.0-small` or `sabia-2.0-medium`

**Important**: The exact name might include the quantization (like `-q4_k_m`). Use the test script to find the exact name!

## Troubleshooting

**If you get "model not found" error:**
1. Run `npm run test` to see available models
2. Copy the exact model ID from the output
3. Update `.env` file with that exact name

**If model name doesn't match:**
- LM Studio sometimes uses the full filename including quantization
- Just copy the exact name from the test script output
- It's usually safe to use just the base name (without `-q4_k_m`), but the full name is more reliable

## No Code Changes Needed!

The code automatically reads from `.env` file or uses the default. You just need to:
1. ✅ Load model in LM Studio
2. ✅ Find the model name (use test script)
3. ✅ Update `.env` file
4. ✅ Restart bot

That's it! 🎉

