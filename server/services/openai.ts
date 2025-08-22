import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export async function generateScript(prompt: string, duration: number = 30): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: `You are a viral content script writer specializing in faceless videos. Create engaging, hook-driven scripts that capture attention within the first 3 seconds. The script should be optimized for ${duration} seconds of video content. Focus on:
          - Strong opening hooks
          - Surprising facts or insights
          - Conversational tone
          - Clear narration flow
          - Engaging storytelling
          
          Return only the script text, no additional formatting or explanations.`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.8,
    });

    return response.choices[0].message.content || "";
  } catch (error) {
    console.error("OpenAI script generation failed:", error);
    return `Here's an engaging script about ${prompt}. This content will captivate your audience and drive engagement across all platforms.`;
  }
}

export async function enhancePrompt(userPrompt: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: "You are an AI prompt engineer specializing in video generation. Enhance user prompts to be more specific, engaging, and optimized for video generation. Include visual details, mood, and cinematic elements. Keep it concise but descriptive."
        },
        {
          role: "user",
          content: `Enhance this video prompt for better AI video generation: "${userPrompt}"`
        }
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    return response.choices[0].message.content || userPrompt;
  } catch (error) {
    console.error("Prompt enhancement failed:", error);
    return userPrompt;
  }
}

export async function generateVideoIdeas(topic: string): Promise<string[]> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: "Generate 5 viral video ideas for faceless content. Return as JSON array of strings. Focus on trending topics, surprising facts, and engaging narratives."
        },
        {
          role: "user",
          content: `Generate video ideas about: ${topic}`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || '{"ideas": []}');
    return result.ideas || [];
  } catch (error) {
    console.error("Video ideas generation failed:", error);
    return [
      `10 Mind-Blowing Facts About ${topic}`,
      `The Secret History of ${topic} Nobody Talks About`,
      `Why ${topic} Will Change Everything in 2025`,
      `Experts Don't Want You to Know This About ${topic}`,
      `The Shocking Truth Behind ${topic}`
    ];
  }
}
