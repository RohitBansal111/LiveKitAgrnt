# 📞 LiveKit Voice Agent - Call Testing Guide

Your LiveKit agent is now ready for voice calls! Here's how to test it.

## 🎯 Agent Status
- **Agent ID**: `CA_YDPvGr5JdZ78`
- **Status**: Deployed and running
- **Capabilities**: Voice calls, speech-to-text, AI responses, text-to-speech

## 🚀 Quick Test Methods

### Method 1: LiveKit Cloud Dashboard (Easiest)
1. Go to https://cloud.livekit.io
2. Select your `testdevelopment` project
3. Find your agent `CA_YDPvGr5JdZ78`
4. Click "Test" or "Connect"
5. Allow microphone access
6. Start speaking - your agent will respond with voice!

### Method 2: Web Phone Interface
1. Open `phone-interface.html` in your browser
2. Click "📞 Call Agent"
3. Allow microphone access
4. Click "🎤 Start Speaking"
5. Talk to your agent!

### Method 3: Node.js Test Script
1. Get a room token from LiveKit Cloud dashboard
2. Replace `YOUR_ROOM_TOKEN_HERE` in `test-call.js`
3. Run: `node test-call.js`
4. Speak into your microphone

## 🔧 How It Works

### When a User Calls:
1. **User connects** → Agent detects participant
2. **Agent greets** → "Hello! Thank you for calling. I'm your AI assistant. How can I help you today?"
3. **User speaks** → Deepgram converts speech to text
4. **AI processes** → OpenAI generates intelligent response
5. **Agent responds** → Silero converts response to speech
6. **User hears** → Natural voice response

### Voice Flow:
```
User Speech → Deepgram (STT) → OpenAI (AI) → Silero (TTS) → Agent Voice
```

## 🎤 Voice Features

### Speech-to-Text (Deepgram)
- Converts your voice to text
- High accuracy
- Real-time processing

### AI Responses (OpenAI)
- Intelligent conversation
- Context-aware responses
- Friendly phone assistant personality

### Text-to-Speech (Silero)
- Natural voice synthesis
- Multiple voice options
- Low latency

## 🔑 Required API Keys

Make sure these are set in your `livekit.toml`:

```toml
[env]
OPENAI_API_KEY = "sk-your-openai-key"
DEEPGRAM_API_KEY = "your-deepgram-key"
```

## 📱 Testing Scenarios

### Scenario 1: Basic Call
1. User calls agent
2. Agent greets: "Hello! Thank you for calling..."
3. User asks: "What's the weather like?"
4. Agent responds with weather information

### Scenario 2: Conversation
1. User calls agent
2. Agent greets
3. User: "I need help with my account"
4. Agent: "I'd be happy to help with your account. What specific issue are you experiencing?"
5. Continue conversation...

### Scenario 3: Multiple Questions
1. User calls agent
2. Agent greets
3. User asks multiple questions
4. Agent maintains context and responds appropriately

## 🛠️ Customization

### Change Agent Personality
Edit `index.js`:
```javascript
const response = await openai.generateText({
  messages: [
    { 
      role: "system", 
      content: "You are a [friendly/professional/casual] AI assistant..." 
    },
    { role: "user", content: speech.text }
  ],
  model: "gpt-3.5-turbo"
});
```

### Change Voice
Edit `index.js`:
```javascript
await agent.say(response.content, { 
  provider: silero,
  voice: "en_us_ryan" // Try different voices
});
```

### Add Custom Responses
Edit `index.js`:
```javascript
if (speech.text.toLowerCase().includes('hello')) {
  await agent.say("Hello! How can I help you today?");
} else if (speech.text.toLowerCase().includes('time')) {
  await agent.say(`The current time is ${new Date().toLocaleString()}`);
}
```

## 🔍 Monitoring

### View Logs
```bash
lk agent logs CA_YDPvGr5JdZ78
```

### Check Status
```bash
lk agent status CA_YDPvGr5JdZ78
```

### Deploy Updates
```bash
lk agent deploy .
```

## 🎯 Next Steps

1. **Test the voice calls** using any of the methods above
2. **Customize the agent** behavior in `index.js`
3. **Deploy updates** with `lk agent deploy .`
4. **Monitor performance** with logs and status commands

Your agent is ready to handle voice calls! 🎉📞
