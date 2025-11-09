import OpenAI from "openai";

// Initialize OpenAI client
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("OPENAI_API_KEY is not set in environment variables");
}

export const openai = new OpenAI({
  apiKey: apiKey,
});

export async function generateAIResponse(
  prompt: string,
  options: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    responseFormat?: "json_object" | "text";
  } = {}
): Promise<string> {
  const {
    model = "gpt-4o",
    temperature = 0.7,
    maxTokens = 2000,
    responseFormat = "text",
  } = options;

  // Check if API key is configured
  if (!apiKey || apiKey === "your-api-key-here") {
    throw new Error(
      "OpenAI API key is not configured. Please set OPENAI_API_KEY in your .env.local file. Get your API key from https://platform.openai.com/api-keys"
    );
  }

  try {
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content:
            "You are a helpful, empathetic financial planning assistant. Provide practical, actionable advice.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature,
      max_tokens: maxTokens,
      response_format: responseFormat === "json_object" ? { type: "json_object" } : undefined,
    });

    const content = completion.choices[0]?.message?.content || "";
    if (!content) {
      throw new Error("OpenAI returned an empty response");
    }
    return content;
  } catch (error) {
    console.error("OpenAI API Error:", error);
    
    // Provide more specific error messages
    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        throw new Error(
          "OpenAI API key is invalid or missing. Please check your .env.local file and ensure OPENAI_API_KEY is set correctly."
        );
      }
      if (error.message.includes("rate limit") || error.message.includes("429")) {
        throw new Error(
          "OpenAI API rate limit exceeded. Please wait a moment and try again."
        );
      }
      if (error.message.includes("insufficient_quota")) {
        throw new Error(
          "OpenAI API quota exceeded. Please check your OpenAI account billing."
        );
      }
    }
    
    throw new Error(
      `Failed to generate AI response: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}
