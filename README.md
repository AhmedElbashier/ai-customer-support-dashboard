# AI Customer Support Dashboard

![Next.js 15](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6) ![Gemini](https://img.shields.io/badge/Google_Gemini-API-8E75B2) ![License: MIT](https://img.shields.io/badge/license-MIT-green)

**Live demo:** https://ai-customer-support-dashboard-ruby.vercel.app/

A dashboard for customer-support teams that uses Google Gemini to turn raw chat transcripts into
something an agent can act on: a short summary, the customer's sentiment, and a suggested reply.

> Dashboard metrics (conversation counts, resolution rate, CSAT, agent stats) are **hard-coded sample
> values** for demonstration. Nothing in this repo is connected to a real contact center.

<!-- TODO before publishing: add docs/screenshots/overview.png and chat-analysis.png from the live demo -->

## Features

- **Chat analysis** (`/chat-analysis`): paste a transcript → `POST /api/analyze-chat` asks Gemini for
  strict JSON (`summary`, `sentiment`, `suggestedResponse`) and renders it. Falls back to a mock
  response when no API key is configured, so the UI is demoable offline.
- **AI insights**: a server action asks Gemini for a two-sentence executive insight on the dashboard metrics.
- **Overview** cards and **Recharts** charts; **agent performance** and **settings** pages.
- Responsive layout: sidebar on desktop, bottom navigation on mobile. Tailwind CSS v4 + shadcn/ui.

## How it works

```
Browser ──► /chat-analysis (client) ──POST transcript──► /api/analyze-chat (route handler)
                                                           │  GoogleGenerativeAI (gemini-2.5-flash,
                                                           │  responseMimeType: application/json)
                                                           ▼
                                             { summary, sentiment, suggestedResponse }
```

## Run locally

```bash
git clone https://github.com/AhmedElbashier/ai-customer-support-dashboard.git
cd ai-customer-support-dashboard
npm install
cp .env.example .env.local     # set GEMINI_API_KEY (optional: mock responses without it)
npm run dev                    # http://localhost:3000
```

| Variable | Required | |
|---|---|---|
| `GEMINI_API_KEY` | no | Without it, the API returns a canned demo analysis |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | no | Reserved; authentication is not wired up yet |

### Request and response handling

`POST /api/analyze-chat` returns `400` for a malformed JSON body, a missing/blank/non-string
`transcript`, or a transcript over 20,000 characters. The model output is accepted only if it is a JSON
object with non-empty `summary` and `suggestedResponse` and a `sentiment` of Positive/Negative/Neutral
(case-insensitive, normalized; a ```` ```json ```` fence is stripped). Anything else falls back to a
Neutral "failed to parse" result instead of being passed to the UI as-is.

```bash
npm test          # node --test, no extra dependencies (Node 22.18+ / 24 for TS type stripping)
npm run typecheck
npm run lint
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, tests and a production build on Node 24
for every push to `main` and every pull request. No secrets are needed: without `GEMINI_API_KEY` the app
uses its demo responses.

## Project structure

```
src/app/page.tsx                     overview (cards, charts, AI insight)
src/app/chat-analysis/page.tsx       transcript analysis UI
src/app/api/analyze-chat/route.ts    Gemini call + fallback
src/lib/chat-analysis.ts             request validation + response parsing (unit tested)
src/app/actions.ts                   server action for AI insights
src/app/agent-performance/page.tsx   agent stats (sample data)
src/components/                      sidebar, header, cards, charts, mobile nav
```

## Roadmap

- Connect metrics to a real source (e.g. a contact-center reporting API) behind a data-access layer.

## License

MIT © Ahmed Elbashier
