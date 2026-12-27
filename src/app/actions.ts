"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { hasUsableGeminiKey } from "@/lib/chat-analysis";

export async function generateAiInsights() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!hasUsableGeminiKey(apiKey)) {
    // Return mock data if no key is provided, ensuring dashboard still works
    return {
      success: true,
      insights:
        "Mock Insight: Based on this week's data, we've noticed a 15% increase in technical support queries related to 'Authentication'. Consider updating the FAQ module to deflect these common issues.",
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Analyze the following customer support dashboard metrics and provide a 2 sentence executive insight:
- Total Conversations: 14,235
- AI Resolution Rate: 76.4%
- Customer Satisfaction: 94%
- Top Category: Billing
    
Provide a short, professional, and actionable insight highlighting these metrics.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return { success: true, insights: text };
  } catch (error) {
    console.error("Gemini API Error", error);
    return {
      success: false,
      insights: "Failed to generate insights from Gemini API. Please check your API key and quota.",
    };
  }
}
