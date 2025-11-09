import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { task, milestone, userProfile, conversationHistory } = await request.json();

    // Validate input
    if (!task || !milestone || !userProfile) {
      return NextResponse.json(
        { error: "Missing required fields: task, milestone, or userProfile" },
        { status: 400 }
      );
    }

    // Check for OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    // Build context-aware prompt
    const systemPrompt = `You are a helpful financial advisor assistant helping a user complete a specific task in their financial journey.

USER CONTEXT:
- Name: ${userProfile.name}
- Age: ${userProfile.age}
- Income: $${userProfile.income?.toLocaleString() || 'unknown'}
- Location: ${userProfile.location}
- Life Transition: ${userProfile.transition}
- Timeline: ${userProfile.timeline}

CURRENT MILESTONE:
${milestone.title} - ${milestone.description}

SPECIFIC TASK USER IS ASKING ABOUT:
"${task.task}"

Provide helpful, personalized advice for THIS specific task based on the user's situation. Keep responses concise (2-3 paragraphs max), actionable, and empathetic. Use their specific numbers when relevant.`;

    // Call OpenAI API
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', // Use mini for speed and cost
        messages: [
          { role: 'system', content: systemPrompt },
          ...(conversationHistory || []),
        ],
        temperature: 0.7,
        max_tokens: 300, // Keep responses concise
      }),
    });

    if (!openaiResponse.ok) {
      const errorData = await openaiResponse.json();
      throw new Error(errorData.error?.message || 'OpenAI API error');
    }

    const data = await openaiResponse.json();
    const aiMessage = data.choices[0]?.message?.content || "I'm not sure how to help with that specific task. Could you rephrase your question?";

    return NextResponse.json({
      success: true,
      message: aiMessage,
    });
  } catch (error: any) {
    console.error('Task chat error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to get AI response',
      },
      { status: 500 }
    );
  }
}

