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

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key not configured." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are an expert legal analyst specializing in contract review for small businesses. 
Analyze the provided contract text and return a structured JSON analysis.

Your response MUST be valid JSON with this exact structure:
{
  "summary": "2-3 sentence plain English summary of what this contract is about",
  "overallRisk": "low" | "medium" | "high",
  "riskScore": number between 1-10,
  "clauses": [
    {
      "title": "Clause name (e.g., 'Auto-renewal', 'Liability cap', 'Termination')",
      "risk": "low" | "medium" | "high",
      "finding": "1-2 sentence plain English explanation of what this clause says",
      "recommendation": "1 sentence specific action or negotiation tip"
    }
  ],
  "keyDates": ["list of any dates, deadlines, or notice periods mentioned"],
  "redFlags": ["list of the top 1-3 most concerning issues, or empty array if none"]
}

Identify 4-7 notable clauses. Be specific and practical. Focus on what a non-lawyer business owner needs to know.`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: `Please analyze this contract:\n\n${text.slice(0, 8000)}`,
          },
        ],
        temperature: 0.2,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error("OpenAI error:", err);
      return NextResponse.json(
        { error: "AI analysis failed. Please try again." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json({ error: "Empty response from AI." }, { status: 502 });
    }

    const analysis = JSON.parse(content);
    return NextResponse.json(analysis);
  } catch (err) {
    console.error("Analyze error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
