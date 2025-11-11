import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const LM_STUDIO_BASE_URL = process.env.LM_STUDIO_URL?.replace('/v1/chat/completions', '') || 'http://localhost:1234';

async function testLMStudio() {
    console.log('🧪 Testing LM Studio Connection...\n');
    console.log(`📍 Base URL: ${LM_STUDIO_BASE_URL}\n`);

    try {
        // Test 1: Check if server is running
        console.log('1️⃣ Checking if server is running...');
        const modelsResponse = await axios.get(`${LM_STUDIO_BASE_URL}/v1/models`, {
            timeout: 5000
        });
        console.log('✅ Server is running!\n');

        // Test 2: List available models
        console.log('2️⃣ Available models:');
        if (modelsResponse.data && modelsResponse.data.data) {
            modelsResponse.data.data.forEach((model, index) => {
                console.log(`   ${index + 1}. ${model.id}`);
            });
            console.log('');
        } else {
            console.log('   No models found in response\n');
        }

        // Test 3: Test chat completion
        console.log('3️⃣ Testing chat completion...');
        const testMessage = {
            model: process.env.MODEL_NAME || 'llama-3.1-70b-instruct',
            messages: [
                {
                    role: 'user',
                    content: 'Eae mano, tudo bem?'
                }
            ],
            temperature: 0.8,
            max_tokens: 50
        };

        const chatResponse = await axios.post(
            `${LM_STUDIO_BASE_URL}/v1/chat/completions`,
            testMessage,
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                timeout: 30000
            }
        );

        if (chatResponse.data && chatResponse.data.choices && chatResponse.data.choices[0]) {
            const response = chatResponse.data.choices[0].message.content;
            console.log('✅ Chat completion works!');
            console.log(`   Response: ${response.substring(0, 100)}...\n`);
        } else {
            console.log('⚠️  Chat completion returned unexpected format\n');
        }

        console.log('🎉 All tests passed! Your LM Studio is ready to use.\n');
        console.log('💡 Tip: Make sure MODEL_NAME in .env matches one of the models above.');

    } catch (error) {
        console.error('❌ Error:', error.message);
        if (error.code === 'ECONNREFUSED') {
            console.error('\n💡 Make sure LM Studio server is running on port 1234');
            console.error('   Go to LM Studio > Start Server');
        } else if (error.response) {
            console.error('\n📋 Response:', error.response.data);
        }
        process.exit(1);
    }
}

testLMStudio();

