# Automatic Model Detection

## ✨ New Feature: Auto-Detect Model from LM Studio

The bot now **automatically detects** which model is loaded in LM Studio and uses it automatically! No manual configuration needed.

## How It Works

1. **On startup**, the bot queries LM Studio's `/v1/models` endpoint
2. **Detects** the currently loaded model (first model in the list)
3. **Uses that model** automatically for all requests
4. **Shows** which model was detected in the console

## Usage

### Simple: Just Load Model in LM Studio
1. Open LM Studio
2. Go to **Chat** tab
3. Select your model from dropdown (e.g., "llama-3.1-8b-instruct")
4. Make sure **"Start Server"** is running
5. Run `npm start`

The bot will automatically detect and use that model! 🎉

### Override: Use Specific Model Name (Fallback Only)
If you want to set a fallback model name (only used if auto-detection fails), create a `.env` file:

```env
MODEL_NAME=llama-3.1-8b-instruct
```

**Note**: The bot **always detects from LM Studio first**. The `.env` MODEL_NAME is only used as a fallback if detection fails.

**To always use auto-detection**: Remove `MODEL_NAME` from `.env` file (or don't create one).

## Console Output

When you start the bot, you'll see:

```
[Config] 🔍 Detecting model from LM Studio...
[Config] ✅ Detected model: llama-3.1-8b-instruct
[Config] 📋 Available models:
[Config] 👉 1. llama-3.1-8b-instruct
[Config]    2. mistral-7b-instruct-v0.3
[Config] ✅ Auto-detected and using model: llama-3.1-8b-instruct
```

If you have a different model name in `.env`, you'll see a warning:

```
[Config] ✅ Auto-detected and using model: llama-3.1-8b-instruct
[Config] ⚠️  Note: .env has MODEL_NAME=old-model-name, but using detected model instead
[Config]    Remove MODEL_NAME from .env to always use auto-detection
```

## Benefits

✅ **No manual configuration** - Just load model in LM Studio  
✅ **Always uses correct model** - No name mismatches  
✅ **See available models** - Shows what's available in LM Studio  
✅ **Easy to switch** - Change model in LM Studio, restart bot  

## Troubleshooting

**If model detection fails:**
- Make sure LM Studio is running
- Make sure "Start Server" is enabled in LM Studio
- Check that a model is loaded in the Chat tab
- The bot will fallback to default model name with a warning

**If you want to use a different model than what's loaded:**
- Set `MODEL_NAME` in `.env` file to override auto-detection

## Technical Details

- Detection happens **before** WhatsApp client initialization
- Uses LM Studio's `/v1/models` API endpoint
- First model in the response is used (usually the currently loaded one)
- Falls back to default if detection fails
- Model name is logged on every API request for debugging

