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
    return NextResponse.json(
      {
        error: "Failed to generate roadmap",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
