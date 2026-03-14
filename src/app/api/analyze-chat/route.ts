import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    if (!transcript) {
      return NextResponse.json({ error: "Transcript is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_google_gemini_api_key_here" || apiKey.startsWith("your_")) {
      // Mock data for UI testing if no API key is provided
      await new Promise(resolve => setTimeout(resolve, 1500));
      return NextResponse.json({
        summary: "The customer is experiencing issues accessing their account after a recent password reset.",
        sentiment: "Negative",
        suggestedResponse: "I understand how frustrating it can be to be locked out of your account. Let me check the system logs to see what's happening and we'll get you back in right away."
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash", 
      generationConfig: { responseMimeType: "application/json" } 
    });

    const prompt = `Analyze the following customer support chat transcript. Return the output STRICTLY as JSON without markdown formatting. The JSON object must have exactly these keys:
- "summary": A brief 1-2 sentence summary of the issue.
- "sentiment": Exactly one of "Positive", "Negative", or "Neutral".
- "suggestedResponse": A professional, helpful response for the agent to send next.

Transcript:
${transcript}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Parse the JSON output safely
    try {
      const data = JSON.parse(text);
      return NextResponse.json(data);
    } catch (parseError) {
      return NextResponse.json({ 
        summary: text.substring(0, 100) + "...", 
        sentiment: "Neutral", 
        suggestedResponse: "Failed to parse AI response. Please ensure your transcript is clear." 
      });
    }
  } catch (error) {
    console.error("Error analyzing chat:", error);
    return NextResponse.json({ error: "Failed to analyze chat" }, { status: 500 });
  }
}
