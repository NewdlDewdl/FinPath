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
    return NextResponse.json(
      {
        error: "Failed to generate comparison",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
