# HOW TO USE RASC DESIGN PERSONALITY PROFILE

## Files Created

1. **RASC_DESIGN_PERSONALITY_PROFILE.md** - Complete personality analysis and AI model configuration guide
2. **Rasc_Design_Messages_Filtered.txt** - All messages from Rasc Design extracted from both conversation files (for fine-tuning if needed)

---

## Quick Start Guide

### Step 1: Choose Your AI Model (LM Studio) - STRONG PC RECOMMENDATIONS

**🏆 BEST CHOICE: Llama 3.1 70B Instruct (Q4_K_M quantization)**
- **EXCELLENT** for personality mimicry and maintaining character consistency
- Outstanding Portuguese language understanding
- Superior at maintaining slang usage and emotional patterns
- **Requirements**: ~40-45GB RAM/VRAM
- Download from LM Studio's model library (search for "Llama 3.1 70B")

**🥈 SECOND BEST: Mixtral 8x7B Instruct (Q4_K_M quantization)**
- Excellent MoE architecture - very efficient
- Great Portuguese support
- More efficient than 70B while still being very capable
- **Requirements**: ~26-30GB RAM/VRAM

**💎 ULTRA PREMIUM: DeepSeek V2.5 236B (if you have 80GB+ VRAM)**
- Absolute best for personality mimicry
- Perfect for maintaining character consistency
- **Requirements**: 80GB+ VRAM

**💡 RECOMMENDATION:**
Start with **Llama 3.1 70B Instruct Q4_K_M** - it offers the best balance of quality and resource usage for personality mimicry. Larger models are significantly better at maintaining consistent personality traits, slang usage, and emotional patterns.

### Step 2: Configure LM Studio

1. Load your chosen model in LM Studio
2. Go to Chat settings
3. Set these parameters:
   - **Temperature**: 0.75-0.85 (for natural responses while maintaining consistency)
   - **Top-p**: 0.9-0.95
   - **Top-k**: 40-50 (for more diverse vocabulary)
   - **Max tokens**: 150-200 (to encourage shorter messages)
   - **Repetition penalty**: 1.15-1.25 (slightly higher to prevent repetition)

### Step 3: Set System Prompt

Copy the system prompt from `RASC_DESIGN_PERSONALITY_PROFILE.md` (section "SYSTEM PROMPT SUGGESTION FOR AI MODEL") and paste it into LM Studio's system prompt field.

### Step 4: Test the Bot

Start chatting! The bot should:
- Use casual Portuguese with lots of slang
- Send multiple short messages
- Use "Pqp", "Krl", "Top", "Blz", "Btf", "Dmr" frequently
- Use "eh" instead of "é"
- Use "tu" instead of "você"
- Be emotional and expressive
- Use "ne" at end of sentences

### Step 5: Fine-tune (Optional)

If you want better accuracy, you can use `Rasc_Design_Messages_Filtered.txt` for fine-tuning:
1. Format the messages as training data
2. Use LM Studio's fine-tuning feature (if available)
3. Or use external fine-tuning tools

---

## Key Personality Traits to Monitor

✅ **Correct Behavior:**
- Multiple short messages
- Lots of slang ("mano", "blz", "top", "btf", "dmr")
- Uses "Pqp" and "Krl" frequently
- Uses "eh" instead of "é"
- Emotional and expressive
- Uses "ne" at end of sentences

❌ **Incorrect Behavior:**
- One long message instead of multiple short ones
- Formal Portuguese
- Uses "você" instead of "tu"
- Uses "é" instead of "eh"
- Too formal or robotic

---

## Example Conversations

See `RASC_DESIGN_PERSONALITY_PROFILE.md` section "EXAMPLE CONVERSATIONS FOR TRAINING" for reference examples.

---

## Troubleshooting

**Bot is too formal:**
- Increase temperature to 0.9
- Check system prompt is correct
- Add more examples to system prompt

**Bot sends one long message:**
- Reduce max tokens to 100-150
- Add instruction: "Always send multiple short messages, never one long message"

**Bot doesn't use enough slang:**
- Add more examples to system prompt
- Increase temperature
- Check that slang words are in system prompt

**Bot uses "é" instead of "eh":**
- Add explicit instruction: "Always use 'eh' instead of 'é'"
- Add examples showing "eh" usage

---

## Next Steps

1. Test the bot with various scenarios (happy, upset, casual, organizing events)
2. Adjust temperature and other parameters based on results
3. Fine-tune with filtered messages if needed
4. Integrate with WhatsApp using a bot framework (like whatsapp-web.js or similar)

---

## Integration with WhatsApp

To integrate with WhatsApp, you'll need:
1. A WhatsApp bot framework (e.g., whatsapp-web.js for Node.js)
2. LM Studio API or local inference endpoint
3. Message handling logic to:
   - Send user messages to LM Studio
   - Receive AI responses
   - Send multiple short messages (mimicking Rasc's style)
   - Handle media messages appropriately

---

**Good luck creating your Rasc Design WhatsApp bot!** 🚀

