import { NextRequest, NextResponse } from "next/server";
import { generateAIResponse } from "@/lib/openai";
import { generateRoadmapPrompt } from "@/lib/ai-prompts";
import { UserProfile, FinancialRoadmap } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const userProfile: UserProfile = await request.json();

    // Validate required fields
    if (
      !userProfile.name ||
      !userProfile.age ||
      !userProfile.income ||
      !userProfile.transition
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Generate prompt
    const prompt = generateRoadmapPrompt(userProfile);

    // Get AI response
    const aiResponse = await generateAIResponse(prompt, {
      model: "gpt-4o",
      temperature: 0.7,
      maxTokens: 2500,
      responseFormat: "json_object",
    });

    // Parse JSON response
    const parsedResponse = JSON.parse(aiResponse);

    // Construct full roadmap
    const roadmap: FinancialRoadmap = {
      transition: userProfile.transition,
      userProfile,
      milestones: parsedResponse.milestones,
      totalEstimatedCost: parsedResponse.totalEstimatedCost,
      potentialSavings: parsedResponse.potentialSavings,
      keyInsights: parsedResponse.keyInsights,
      generatedAt: new Date(),
    };

    return NextResponse.json(roadmap);
  } catch (error) {
    console.error("Error generating roadmap:", error);
    
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    
    // Provide more helpful error messages
    let statusCode = 500;
    let userMessage = "Failed to generate roadmap";
    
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
