# 🚀 AI-Powered Customer Support Dashboard

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://ai-customer-support-dashboard-ruby.vercel.app/)
![Next.js](https://img.shields.io/badge/Next.js%2015-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini%20AI-8E75B2?style=for-the-badge&logo=google&logoColor=white)
![Shadcn UI](https://img.shields.io/badge/Shadcn%20UI-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

A professional, aesthetic, and highly functional AI Customer Support Dashboard built with modern web technologies. This dashboard empowers support agents with intelligent insights, chat sentiment analysis, and real-time metrics, all securely processed by Google's Gemini AI.

**🔗 [View Live Application](https://ai-customer-support-dashboard-ruby.vercel.app/)**

**👨‍💻 Created by Ahmed Elbashier** | [Hire me on Upwork](https://www.upwork.com/freelancers/~015f3febeb0636cf47)

## ✨ Key Features

- **📊 Comprehensive Metrics**: Track Total Conversations, AI Resolution Rate, and CSAT scores with dynamic visual charts via Recharts.
- **🤖 Gemini AI Intercept & Insights**: Automatically generate executive summaries of daily support metric trends.
- **💬 Chat Log Analysis**: Paste customer chat logs directly into the UI to securely extract summaries, detect emotional sentiment (Positive/Negative/Neutral), and propose professional agent responses using Gemini 1.5 Pro.
- **🎨 Premium Dark UI**: Meticulously designed using an Emerald green dark theme, glassmorphic cards, smooth Recharts, and polished Shadcn/Tailwind layouts.

## 🛠 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Directory)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI Integration**: [@google/generative-ai](https://ai.google.dev/) (Gemini API)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/) & [Lucide Icons](https://lucide.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/)

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/ai-customer-support-dashboard.git
cd ai-customer-support-dashboard
npm install
```

### 2. Environment Setup

Copy the example environment file:
```bash
cp .env.example .env.local
```

Fill in the required values in `.env.local`:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: (For future authentication implementation)
- `CLERK_SECRET_KEY`: (For future authentication implementation)
- `GEMINI_API_KEY`: Get your key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
