import OpenAI from "openai";

// Initialize OpenAI client
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("OPENAI_API_KEY is not set in environment variables");
}

export const openai = new OpenAI({
  apiKey: apiKey,
});

// Helper function to sleep/delay
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to check if error is retryable
function isRetryableError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  
  const errorMessage = error.message.toLowerCase();
  
  // Retry on rate limits
  if (errorMessage.includes("rate limit") || errorMessage.includes("429")) {
    return true;
  }
  
  // Retry on server errors (5xx)
  if (errorMessage.includes("500") || errorMessage.includes("502") || 
      errorMessage.includes("503") || errorMessage.includes("504")) {
    return true;
  }
  
  // Retry on timeout
  if (errorMessage.includes("timeout") || errorMessage.includes("timed out")) {
    return true;
  }
  
  return false;
}

// Exponential backoff retry wrapper
async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  initialDelayMs: number = 1000
): Promise<T> {
  let lastError: Error;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      // Don't retry if it's not a retryable error
      if (!isRetryableError(error)) {
        throw lastError;
      }
      
      // Don't retry if we've exhausted all attempts
      if (attempt === maxRetries) {
        throw lastError;
      }
      
      // Calculate delay with exponential backoff: 1s, 2s, 4s
      const delayMs = initialDelayMs * Math.pow(2, attempt);
      
      console.log(
        `OpenAI request failed (attempt ${attempt + 1}/${maxRetries + 1}). ` +
        `Retrying in ${delayMs}ms...`,
        lastError.message
      );
      
      await sleep(delayMs);
    }
  }
  
  throw lastError!;
}

export async function generateAIResponse(
  prompt: string,
  options: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    responseFormat?: "json_object" | "text";
    timeout?: number;
  } = {}
): Promise<string> {
  const {
    model = "gpt-4o",
    temperature = 0.7,
    maxTokens = 2000,
    responseFormat = "text",
    timeout = 30000, // 30 second timeout
  } = options;

  // Check if API key is configured
  if (!apiKey || apiKey === "your-api-key-here") {
    throw new Error(
      "OpenAI API key is not configured. Please set OPENAI_API_KEY in your .env.local file. Get your API key from https://platform.openai.com/api-keys"
    );
  }

  try {
    // Wrap the OpenAI call with retry logic
    const content = await withRetry(async () => {
      // Create a timeout promise
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error("Request timed out after " + timeout + "ms")), timeout);
      });

      // Race between the API call and timeout
      const completion = await Promise.race([
        openai.chat.completions.create({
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
        }),
        timeoutPromise,
      ]);

      const responseContent = completion.choices[0]?.message?.content || "";
      if (!responseContent) {
        throw new Error("OpenAI returned an empty response");
      }
      return responseContent;
    });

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
      if (error.message.includes("timed out") || error.message.includes("timeout")) {
        throw new Error(
          "Request timed out. The AI is taking too long to respond. Please try again."
        );
      }
    }
    
    throw new Error(
      `Failed to generate AI response: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}
