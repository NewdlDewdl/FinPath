import { NextRequest, NextResponse } from "next/server";
import { generateAIResponse } from "@/lib/openai";
import { generateComparisonPrompt } from "@/lib/ai-prompts";
import { UserProfile, DecisionComparison } from "@/lib/types";
import { CompareOptionsRequestSchema } from "@/lib/validation";
import { comparisonCache } from "@/lib/cache";

export async function POST(request: NextRequest) {
  try {
    // Parse request body with error handling
    let body;
    try {
      body = await request.json();
    } catch (jsonError) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON in request body",
          details: "Please ensure you're sending valid JSON data",
        },
        { status: 400 }
      );
    }

    // Validate request with Zod
    const validationResult = CompareOptionsRequestSchema.safeParse(body);
    
    if (!validationResult.success) {
      const errorMessages = validationResult.error.issues.map(
        (issue) => `${issue.path.join(".")}: ${issue.message}`
      );
      return NextResponse.json(
        { 
          success: false,
          error: "Invalid input data",
          details: errorMessages 
        },
        { status: 400 }
      );
    }

    const { userProfile, question, options } = validationResult.data;

    // Check cache first
    const cachedComparison = comparisonCache.get<DecisionComparison>(body);
    if (cachedComparison) {
      console.log("Returning cached comparison");
      return NextResponse.json({
        success: true,
        data: cachedComparison,
        cached: true,
      });
    }

    // Generate prompt
    const prompt = generateComparisonPrompt(question, userProfile, options);

    // Get AI response
    const aiResponse = await generateAIResponse(prompt, {
      model: "gpt-4o",
      temperature: 0.7,
      maxTokens: 2000,
      responseFormat: "json_object",
    });

    // Parse and return
    const comparison: DecisionComparison = JSON.parse(aiResponse);

    // Cache the successful response
    comparisonCache.set(body, comparison, 60); // Cache for 1 hour

    return NextResponse.json({
      success: true,
      data: comparison,
      cached: false,
    });
  } catch (error) {
    console.error("Error generating comparison:", error);
    
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    
    // Provide more helpful error messages
    let statusCode = 500;
    let userMessage = "Failed to generate comparison";
    
    if (errorMessage.includes("API key") || errorMessage.includes("OPENAI_API_KEY")) {
      statusCode = 500;
      userMessage = "OpenAI API key is not configured. Please set OPENAI_API_KEY in your .env.local file.";
    } else if (errorMessage.includes("rate limit") || errorMessage.includes("429")) {
      statusCode = 429;
      userMessage = "API rate limit exceeded. Please wait a moment and try again.";
    } else if (errorMessage.includes("quota")) {
      statusCode = 402;
      userMessage = "OpenAI API quota exceeded. Please check your account billing.";
    } else if (errorMessage.includes("JSON")) {
      statusCode = 500;
      userMessage = "Failed to parse AI response. Please try again.";
    } else if (errorMessage.includes("timeout") || errorMessage.includes("timed out")) {
      statusCode = 504;
      userMessage = "Request timed out. The AI is taking too long to respond. Please try again.";
    }
    
    return NextResponse.json(
      {
        success: false,
        error: userMessage,
        details: errorMessage,
      },
      { status: statusCode }
    );
  }
}
