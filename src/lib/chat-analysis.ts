// Request validation and Gemini response parsing for POST /api/analyze-chat.
// Kept free of Next.js imports so it can be unit tested with `node --test`.

export type Sentiment = "Positive" | "Negative" | "Neutral";

export interface ChatAnalysis {
  summary: string;
  sentiment: Sentiment;
  suggestedResponse: string;
}

/** Upper bound for a pasted transcript, to keep prompt size (and cost) predictable. */
export const MAX_TRANSCRIPT_CHARS = 20_000;

export type TranscriptCheck =
  | { ok: true; transcript: string }
  | { ok: false; error: string };

/** Validates the parsed request body. Returns the trimmed transcript or a 400-style error. */
export function readTranscript(body: unknown): TranscriptCheck {
  const value =
    body !== null && typeof body === "object"
      ? (body as Record<string, unknown>).transcript
      : undefined;

  if (typeof value !== "string" || value.trim() === "") {
    return { ok: false, error: "Transcript is required" };
  }
  const transcript = value.trim();
  if (transcript.length > MAX_TRANSCRIPT_CHARS) {
    return {
      ok: false,
      error: `Transcript is too long (max ${MAX_TRANSCRIPT_CHARS} characters)`,
    };
  }
  return { ok: true, transcript };
}

const SENTIMENTS: readonly Sentiment[] = ["Positive", "Negative", "Neutral"];

/** Maps "negative", " NEGATIVE " etc. to the canonical label; anything else -> null. */
export function normalizeSentiment(value: unknown): Sentiment | null {
  if (typeof value !== "string") return null;
  const v = value.trim().toLowerCase();
  return SENTIMENTS.find((s) => s.toLowerCase() === v) ?? null;
}

/** Removes a ```json ... ``` (or bare ```) fence the model sometimes adds despite the JSON mime type. */
export function stripCodeFence(text: string): string {
  const m = text.trim().match(/^```[a-zA-Z]*\s*\n?([\s\S]*?)\n?```$/);
  return m ? m[1].trim() : text.trim();
}

/**
 * Parses the model output into a ChatAnalysis.
 * Returns null when the text is not JSON or a required field is missing/invalid,
 * so the caller can fall back instead of passing an arbitrary object to the UI.
 */
export function parseChatAnalysis(text: string): ChatAnalysis | null {
  let data: unknown;
  try {
    data = JSON.parse(stripCodeFence(text));
  } catch {
    return null;
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) return null;

  const obj = data as Record<string, unknown>;
  const sentiment = normalizeSentiment(obj.sentiment);
  const summary = typeof obj.summary === "string" ? obj.summary.trim() : "";
  const suggestedResponse =
    typeof obj.suggestedResponse === "string" ? obj.suggestedResponse.trim() : "";

  if (!sentiment || !summary || !suggestedResponse) return null;
  return { summary, sentiment, suggestedResponse };
}
