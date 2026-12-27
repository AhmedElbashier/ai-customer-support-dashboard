import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_TRANSCRIPT_CHARS,
  hasUsableGeminiKey,
  normalizeSentiment,
  parseChatAnalysis,
  readTranscript,
  stripCodeFence,
} from "../src/lib/chat-analysis.ts";

test("readTranscript accepts and trims a string transcript", () => {
  assert.deepEqual(readTranscript({ transcript: "  Customer: hi \n" }), {
    ok: true,
    transcript: "Customer: hi",
  });
});

test("readTranscript rejects missing, blank and non-string transcripts", () => {
  for (const body of [null, undefined, "x", [], {}, { transcript: "   " }, { transcript: 42 }, { transcript: ["a"] }]) {
    assert.equal(readTranscript(body).ok, false, JSON.stringify(body));
  }
});

test("readTranscript rejects transcripts over the size limit", () => {
  const r = readTranscript({ transcript: "a".repeat(MAX_TRANSCRIPT_CHARS + 1) });
  assert.equal(r.ok, false);
  assert.match(r.error, /too long/);
  assert.equal(readTranscript({ transcript: "a".repeat(MAX_TRANSCRIPT_CHARS) }).ok, true);
});

test("normalizeSentiment maps case/whitespace variants and rejects others", () => {
  assert.equal(normalizeSentiment(" negative "), "Negative");
  assert.equal(normalizeSentiment("POSITIVE"), "Positive");
  assert.equal(normalizeSentiment("Neutral"), "Neutral");
  assert.equal(normalizeSentiment("Mixed"), null);
  assert.equal(normalizeSentiment(1), null);
});

test("hasUsableGeminiKey rejects missing, blank and your_* placeholders", () => {
  assert.equal(hasUsableGeminiKey(undefined), false);
  assert.equal(hasUsableGeminiKey(""), false);
  assert.equal(hasUsableGeminiKey("   "), false);
  assert.equal(hasUsableGeminiKey("your_google_gemini_api_key_here"), false);
  assert.equal(hasUsableGeminiKey("YOUR_API_KEY"), false);
  assert.equal(hasUsableGeminiKey("  your_secret  "), false);
  assert.equal(hasUsableGeminiKey("AIzaSyRealLookingKey123"), true);
  assert.equal(hasUsableGeminiKey("  AIzaSyRealLookingKey123  "), true);
});

test("stripCodeFence removes ```json fences and leaves plain JSON alone", () => {
  assert.equal(stripCodeFence('```json\n{"a":1}\n```'), '{"a":1}');
  assert.equal(stripCodeFence('```\n{"a":1}\n```'), '{"a":1}');
  assert.equal(stripCodeFence(' {"a":1} '), '{"a":1}');
  assert.equal(stripCodeFence('\uFEFF{"a":1}'), '{"a":1}');
  assert.equal(
    stripCodeFence('Here is the JSON:\n```json\n{"a":1}\n```\nHope that helps.'),
    '{"a":1}',
  );
});

test("parseChatAnalysis returns a normalized analysis for valid output", () => {
  const text = '```json\n{"summary":" Locked out after reset. ","sentiment":"negative","suggestedResponse":"Sorry, checking now.","extra":true}\n```';
  assert.deepEqual(parseChatAnalysis(text), {
    summary: "Locked out after reset.",
    sentiment: "Negative",
    suggestedResponse: "Sorry, checking now.",
  });
});

test("parseChatAnalysis accepts a UTF-8 BOM and fenced JSON wrapped in prose", () => {
  const payload = {
    summary: "Locked out after reset.",
    sentiment: "Negative",
    suggestedResponse: "Sorry, checking now.",
  };
  const json = JSON.stringify(payload);

  assert.deepEqual(parseChatAnalysis(`\uFEFF${json}`), payload);
  assert.deepEqual(
    parseChatAnalysis(`Sure — here you go:\n\`\`\`json\n${json}\n\`\`\`\nLet me know if you need more.`),
    payload,
  );
});

test("parseChatAnalysis keeps triple backticks that appear inside JSON string values", () => {
  const payload = {
    summary: "Locked out after reset.",
    sentiment: "Negative",
    suggestedResponse: "Try ```reset``` then retry.",
  };
  const json = JSON.stringify(payload);

  assert.deepEqual(parseChatAnalysis(json), payload);
  assert.deepEqual(parseChatAnalysis(`\`\`\`json\n${json}\n\`\`\``), payload);
  assert.deepEqual(
    parseChatAnalysis(`Here you go:\n\`\`\`json\n${json}\n\`\`\`\nThanks.`),
    payload,
  );
});

test("parseChatAnalysis returns null for non-JSON, arrays and missing/invalid fields", () => {
  assert.equal(parseChatAnalysis("Sure! Here is the analysis..."), null);
  assert.equal(parseChatAnalysis("[]"), null);
  assert.equal(parseChatAnalysis("null"), null);
  assert.equal(parseChatAnalysis('{"summary":"x","sentiment":"Mixed","suggestedResponse":"y"}'), null);
  assert.equal(parseChatAnalysis('{"summary":"x","sentiment":"Neutral"}'), null);
  assert.equal(parseChatAnalysis('{"summary":"","sentiment":"Neutral","suggestedResponse":"y"}'), null);
});
