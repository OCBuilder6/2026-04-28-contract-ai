import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || text.trim().length < 50) {
      return NextResponse.json(
        { error: "Please provide at least 50 characters of contract text." },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "AI service not configured." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are an expert legal analyst specializing in contract review for small businesses. 
Analyze the provided contract text and return a structured JSON analysis.

Your response MUST be valid JSON with this exact structure:
{
  "summary": "2-3 sentence plain English summary of what this contract is about",
  "overallRisk": "low" or "medium" or "high",
  "riskScore": a number between 1 and 10,
  "clauses": [
    {
      "title": "Clause name (e.g., Auto-renewal, Liability cap, Termination)",
      "risk": "low" or "medium" or "high",
      "finding": "1-2 sentence plain English explanation of what this clause says",
      "recommendation": "1 sentence specific action or negotiation tip"
    }
  ],
  "keyDates": ["list of any dates, deadlines, or notice periods mentioned"],
  "redFlags": ["list of the top 1-3 most concerning issues, or empty array if none"]
}

Identify 4-7 notable clauses. Be specific and practical. Focus on what a non-lawyer business owner needs to know. Return ONLY valid JSON, no markdown, no explanation.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-haiku-20240307",
        max_tokens: 2048,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `Please analyze this contract and return JSON only:\n\n${text.slice(0, 8000)}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error("Anthropic error:", err);
      return NextResponse.json(
        { error: "AI analysis failed. Please try again." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content = data.content?.[0]?.text;

    if (!content) {
      return NextResponse.json({ error: "Empty response from AI." }, { status: 502 });
    }

    // Strip any markdown code blocks if present
    const cleaned = content.replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/i, "").trim();
    const analysis = JSON.parse(cleaned);
    return NextResponse.json(analysis);
  } catch (err) {
    console.error("Analyze error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
