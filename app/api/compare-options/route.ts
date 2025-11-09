import { NextRequest, NextResponse } from "next/server";
import { generateAIResponse } from "@/lib/openai";
import { generateComparisonPrompt } from "@/lib/ai-prompts";
import { UserProfile, DecisionComparison } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const {
      userProfile,
      question,
      options,
    }: {
      userProfile: UserProfile;
      question: string;
      options: string[];
    } = await request.json();

    // Validate inputs
    if (!question || !options || options.length < 2) {
      return NextResponse.json(
        { error: "Must provide question and at least 2 options" },
        { status: 400 }
      );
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

    return NextResponse.json(comparison);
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
    }
    
    return NextResponse.json(
      {
        error: userMessage,
        details: errorMessage,
      },
      { status: statusCode }
    );
  }
}
