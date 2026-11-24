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

## Project structure

```
src/app/page.tsx                     overview (cards, charts, AI insight)
src/app/chat-analysis/page.tsx       transcript analysis UI
src/app/api/analyze-chat/route.ts    Gemini call + JSON parsing + fallback
src/app/actions.ts                   server action for AI insights
src/app/agent-performance/page.tsx   agent stats (sample data)
src/components/                      sidebar, header, cards, charts, mobile nav
```

## Roadmap

- Validate the Gemini response with a schema (zod) instead of a bare `JSON.parse`.
- Connect metrics to a real source (e.g. a contact-center reporting API) behind a data-access layer.
- Add unit tests for the route handler and a GitHub Actions workflow.

## License

MIT © Ahmed Elbashier
