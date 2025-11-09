import { NextRequest, NextResponse } from "next/server";
import { generateAIResponse } from "@/lib/openai";
import { generateRoadmapPrompt } from "@/lib/ai-prompts";
import { UserProfile, FinancialRoadmap } from "@/lib/types";
import { GenerateRoadmapRequestSchema, RoadmapResponseSchema } from "@/lib/validation";
import { roadmapCache } from "@/lib/cache";
import { z } from "zod";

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
    const requestValidation = GenerateRoadmapRequestSchema.safeParse(body);
    
    if (!requestValidation.success) {
      const errorMessages = requestValidation.error.issues.map(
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

    const userProfile: UserProfile = requestValidation.data;

    // Check cache first
    const cachedRoadmap = roadmapCache.get<FinancialRoadmap>(body);
    if (cachedRoadmap) {
      console.log("Returning cached roadmap");
      return NextResponse.json({
        success: true,
        data: cachedRoadmap,
        cached: true,
      });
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

    // Validate AI response structure
    const responseValidation = RoadmapResponseSchema.safeParse(parsedResponse);
    
    if (!responseValidation.success) {
      console.error("AI response validation failed:", responseValidation.error.issues);
      console.error("Invalid response:", JSON.stringify(parsedResponse, null, 2));
      
      throw new Error(
        "AI returned an invalid response format. Please try again or use sample data for demo."
      );
    }

    // Construct full roadmap
    const roadmap: FinancialRoadmap = {
      transition: userProfile.transition,
      userProfile,
      milestones: responseValidation.data.milestones,
      totalEstimatedCost: responseValidation.data.totalEstimatedCost,
      potentialSavings: responseValidation.data.potentialSavings,
      keyInsights: responseValidation.data.keyInsights,
      generatedAt: new Date(),
    };

    // Cache the successful response
    roadmapCache.set(body, roadmap, 60); // Cache for 1 hour

    return NextResponse.json({
      success: true,
      data: roadmap,
      cached: false,
    });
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
    } else if (errorMessage.includes("JSON") || errorMessage.includes("invalid response format")) {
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
