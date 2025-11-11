# LM Studio Model Recommendations for Brazilian Portuguese

## 🎯 Quick Decision Guide

**Don't want to download 42GB?** Here are better options:

- **Best Overall (Recommended)**: **Llama 3.1 8B** - Only 4.6GB, excellent quality
- **Smallest Option**: **Llama 3.2 3B** - Only 2.0GB, still good quality
- **Better Quality**: **Llama 3.1 13B** - 7.3GB, better than 8B
- **Best for Portuguese**: **Sabia 2.0 Medium** - 4.5GB, trained on Brazilian Portuguese

**Skip the 70B model** unless you have RTX 4090+ or multiple high-end GPUs. The 8B model works great for this use case!

## Current Model Issues
Your current model (`openai-gpt-oss-20b-abliterated-uncensored-neo-imatrix`) appears to have issues with:
- Empty responses (content field empty)
- Reasoning mode outputting instead of direct responses
- Not handling Brazilian Portuguese slang well

## Recommended Models for Brazilian Portuguese

### 🥇 **RECOMMENDED: Llama 3.1 8B Instruct** ⭐ **START HERE**
- **Model Name**: `llama-3.1-8b-instruct`
- **Quantization**: Q4_K_M (recommended) or Q5_K_M
- **File Size**: ~4.6GB (Q4_K_M) or ~5.1GB (Q5_K_M)
- **VRAM Required**: ~5-6GB
- **System RAM**: 8GB+ recommended
- **Why**: Excellent Portuguese support, perfect balance of quality and performance, follows instructions well
- **Best For**: Most users - great quality without huge download
- **Download**: Search "llama-3.1-8b-instruct" in LM Studio

### 🥈 **Alternative: Llama 3.1 13B Instruct** (Better Quality, Still Manageable)
- **Model Name**: `llama-3.1-13b-instruct`
- **Quantization**: Q4_K_M
- **File Size**: ~7.3GB
- **VRAM Required**: ~8-9GB
- **System RAM**: 16GB+ recommended
- **Why**: Better quality than 8B, still reasonable size
- **Best For**: Users with 8GB+ VRAM who want better quality
- **Download**: Search "llama-3.1-13b-instruct" in LM Studio

### 🥉 **Small & Fast: Llama 3.2 3B Instruct** (Smallest Option)
- **Model Name**: `llama-3.2-3b-instruct`
- **Quantization**: Q4_K_M
- **File Size**: ~2.0GB
- **VRAM Required**: ~3-4GB
- **System RAM**: 8GB+ recommended
- **Why**: Very small download, still good Portuguese support
- **Best For**: Users with limited VRAM or slow internet
- **Download**: Search "llama-3.2-3b-instruct" in LM Studio

### 💡 **Alternative: Mistral 7B Instruct**
- **Model Name**: `mistral-7b-instruct-v0.3`
- **Quantization**: Q4_K_M
- **File Size**: ~4.1GB
- **VRAM Required**: ~4-5GB
- **System RAM**: 8GB+ recommended
- **Why**: Good multilingual support, handles casual language well
- **Best For**: Alternative to Llama 3.1 8B
- **Download**: Search "mistral-7b-instruct" in LM Studio

### 🇧🇷 **Brazilian-Specific: Sabia 2.0** (Best for Portuguese Slang)
- **Model Name**: `sabia-2.0-small` or `sabia-2.0-medium`
- **Quantization**: Q4_K_M
- **File Size**: ~2.5GB (small) or ~4.5GB (medium)
- **VRAM Required**: ~3-4GB (small) or ~7-8GB (medium)
- **System RAM**: 8GB+ recommended
- **Why**: Specifically trained on Brazilian Portuguese, understands slang perfectly
- **Best For**: Users who want the most authentic Brazilian Portuguese
- **Download**: Search "sabia-2.0" in LM Studio

### 🔥 **Premium Option: Llama 3.1 70B Instruct** (Only if you have powerful hardware)
- **Model Name**: `llama-3.1-70b-instruct`
- **Quantization**: Q4_K_M
- **File Size**: ~42GB
- **VRAM Required**: ~40GB (Q4_K_M) or ~45GB (Q5_K_M)
- **System RAM**: 64GB+ recommended
- **GPU Requirements**: 
  - RTX 4090 (24GB) - Can run Q4_K_M with offloading
  - RTX 6000 Ada (48GB) - Perfect fit
  - Multiple GPUs recommended
- **Why**: Best quality for personality mimicry, most accurate
- **Best For**: Users with RTX 4090+ or multiple high-end GPUs
- **Download**: Search "llama-3.1-70b-instruct" in LM Studio
- **⚠️ Warning**: Very large download, requires powerful hardware

## How to Download Models in LM Studio

1. Open LM Studio
2. Go to "Search" tab
3. Search for the model name (e.g., "llama-3.1-70b-instruct")
4. Click "Download" on the model
5. Select quantization (Q4_K_M recommended for balance)
6. Wait for download to complete
7. Go to "Chat" tab and select the model
8. Update your `.env` file with the new model name

## Recommended Settings

Once you have a better model, use these settings:

```javascript
{
    temperature: 0.75,        // Lower for more consistent personality
    top_p: 0.9,
    top_k: 40,
    max_tokens: 150,          // Short messages like Rasc
    repetition_penalty: 1.2
}
```

## Why These Models Are Better

1. **Better Portuguese Support**: Trained on more Portuguese data
2. **Instruction Following**: Better at following system prompts
3. **No Reasoning Mode**: Don't output thinking process
4. **Casual Language**: Handle slang and informal language better
5. **Consistency**: More consistent personality output

## Quick Start Recommendation

### ⭐ **START HERE: Llama 3.1 8B Instruct Q4_K_M**
- **File Size**: Only 4.6GB download
- **VRAM**: Needs 5-6GB (works on RTX 3060, RTX 4060, etc.)
- **Quality**: Excellent for this use case
- **Why**: Perfect balance - great quality without huge download

### 🚀 **If you want better quality: Llama 3.1 13B Instruct Q4_K_M**
- **File Size**: 7.3GB download
- **VRAM**: Needs 8-9GB (works on RTX 3070, RTX 4070, etc.)
- **Quality**: Better than 8B, still manageable size

### 💾 **If you have limited VRAM: Llama 3.2 3B Instruct Q4_K_M**
- **File Size**: Only 2.0GB download
- **VRAM**: Needs 3-4GB (works on most GPUs)
- **Quality**: Good enough for casual chat

### 🇧🇷 **Best for Brazilian Portuguese: Sabia 2.0 Medium**
- **File Size**: 4.5GB download
- **VRAM**: Needs 7-8GB
- **Quality**: Specifically trained on Brazilian Portuguese slang

## System Requirements Summary

| Model | File Size | VRAM Needed | GPU Examples |
|-------|-----------|-------------|--------------|
| Llama 3.2 3B | 2.0GB | 3-4GB | GTX 1660, RTX 3050 |
| Llama 3.1 8B | 4.6GB | 5-6GB | RTX 3060, RTX 4060 |
| Llama 3.1 13B | 7.3GB | 8-9GB | RTX 3070, RTX 4070 |
| Llama 3.1 70B | 42GB | 40GB+ | RTX 4090 (with offloading) or RTX 6000 Ada |

**Note**: You can also use CPU mode if you don't have enough VRAM, but it will be slower.

## Testing Your Model

After switching models, test with these prompts:
- "Eae mano" → Should respond with short casual message
- "Blz" → Should acknowledge briefly
- "Bora pro rolê?" → Should respond enthusiastically about party

If the model outputs reasoning or long explanations, it's not the right model for this use case.

