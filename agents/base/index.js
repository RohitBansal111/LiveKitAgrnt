import { OpenAI } from "@livekit/agents-plugin-openai";
import { Deepgram } from "@livekit/agents-plugin-deepgram";
import { Silero } from "@livekit/agents-plugin-silero";

export default async function(agent) {
  console.log("🎤 Voice Agent starting...");
  
  // Initialize plugins
  const openai = new OpenAI();
  const deepgram = new Deepgram();
  const silero = new Silero();

  // Handle participant joining (when user calls)
  agent.on("participantConnected", async (participant) => {
    console.log("📞 User called:", participant.identity);
    
    // Welcome message when user joins
    await agent.say("Hello! Thank you for calling. I'm your AI assistant. How can I help you today?", {
      provider: silero,
      voice: "en_us_lessac"
    });
  });

  // Handle voice/speech input
  agent.on("speech", async (speech) => {
    console.log("🎤 User said:", speech.text);
    
    try {
      // Generate response using OpenAI
      const response = await openai.generateText({
        messages: [
          { 
            role: "system", 
            content: "You are a helpful AI assistant answering phone calls. Be friendly, concise, and helpful. Keep responses under 2 sentences." 
          },
          { role: "user", content: speech.text }
        ],
        model: "gpt-3.5-turbo"
      });

      console.log("Agent responding:", response.content);

      // Convert response to speech using Silero
      await agent.say(response.content, { 
        provider: silero,
        voice: "en_us_lessac"
      });
    } catch (error) {
      console.error("Error processing speech:", error);
      await agent.say("I'm sorry, I didn't catch that. Could you please repeat?", {
        provider: silero,
        voice: "en_us_lessac"
      });
    }
  });

  // Handle text messages (fallback)
  agent.on("message", async (msg) => {
    console.log("Received text:", msg.content);
    await agent.say(`You said: ${msg.content}`, {
      provider: silero,
      voice: "en_us_lessac"
    });
  });

  // Handle participant leaving
  agent.on("participantDisconnected", async (participant) => {
    console.log(" User hung up:", participant.identity);
  });

  console.log(" Voice Agent ready for calls!");
}
