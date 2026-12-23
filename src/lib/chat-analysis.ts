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

/**
 * True when GEMINI_API_KEY looks like a real key (trimmed, non-empty, not a `your_*` placeholder).
 */
export function hasUsableGeminiKey(apiKey: string | undefined): apiKey is string {
  if (apiKey === undefined) return false;
  const trimmed = apiKey.trim();
  if (trimmed === "") return false;
  if (trimmed.toLowerCase().startsWith("your_")) return false;
  return true;
}

/** Strip a leading UTF-8 BOM so JSON.parse does not fail on otherwise-valid model output. */
function stripBom(text: string): string {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function looksLikeJson(text: string): boolean {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

const FENCE_LINE = /^\s*```[a-zA-Z0-9]*\s*$/;

/**
 * Pulls the body of a markdown fence whose delimiters are whole lines.
 * Uses the last closing fence so backticks inside JSON strings are kept.
 */
function extractLineFencedBlock(text: string): string | null {
  const lines = text.split(/\r?\n/);
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (FENCE_LINE.test(lines[i])) {
      start = i;
      break;
    }
  }
  if (start === -1) return null;

  let end = -1;
  for (let i = lines.length - 1; i > start; i--) {
    if (FENCE_LINE.test(lines[i])) {
      end = i;
      break;
    }
  }
  if (end === -1) return null;
  return stripBom(lines.slice(start + 1, end).join("\n")).trim();
}

/**
 * Removes a ```json ... ``` (or bare ```) fence the model sometimes adds despite the JSON mime type.
 * Also strips a leading BOM and extracts a fenced block when brief prose wraps the fence.
 * Already-valid JSON is returned unchanged so ``` inside string values is preserved.
 */
export function stripCodeFence(text: string): string {
  const cleaned = stripBom(text).trim();
  if (looksLikeJson(cleaned)) return cleaned;

  // Whole-string fence (optional newlines around the payload).
  const whole = cleaned.match(/^```[a-zA-Z0-9]*\s*\n?([\s\S]*)\n?```$/);
  if (whole) return stripBom(whole[1]).trim();

  // Prose before/after a line-delimited fence.
  const extracted = extractLineFencedBlock(cleaned);
  return extracted ?? cleaned;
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
