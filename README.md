# ColdCraft AI ⚡

> **Generate personalized cold emails that actually get replies.**

ColdCraft AI is a production-ready AI SaaS application that generates personalized cold emails, LinkedIn messages, and follow-up emails using OpenRouter's AI API. Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

![ColdCraft AI](https://img.shields.io/badge/Next.js-15-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

---

## Features

- 🤖 **AI-Powered** — GPT-4o via OpenRouter for high-quality, personalized output
- 📧 **4 Outputs per generation** — Subject line, cold email, LinkedIn message, follow-up
- 🎨 **Premium dark UI** — Glassmorphism, gradient blobs, Framer Motion animations
- ⚡ **Instant copy & download** — Copy to clipboard or download as .txt
- 🔁 **Regenerate** — One-click regeneration for any card
- 📱 **Fully responsive** — Mobile-first design
- ⌨️ **Keyboard shortcut** — Ctrl/Cmd + Enter to generate

---

## Installation

### Prerequisites

- Node.js 18+ 
- An [OpenRouter](https://openrouter.ai) API key (free tier available)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/coldcraft-ai.git
cd coldcraft-ai

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local

# 4. Add your OpenRouter API key to .env.local
# OPENROUTER_API_KEY=your_key_here

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `OPENROUTER_API_KEY` | Your OpenRouter API key | ✅ Yes |

Get your API key at [https://openrouter.ai/keys](https://openrouter.ai/keys).

The free tier includes enough credits to test the app extensively.

---

## Deploy to Vercel (Under 5 Minutes)

### Option A: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Option B: CLI Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow the prompts)
vercel

# Set the environment variable
vercel env add OPENROUTER_API_KEY
# Paste your OpenRouter API key when prompted

# Deploy to production
vercel --prod
```

### Option C: GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Add environment variable:
   - **Name:** `OPENROUTER_API_KEY`  
   - **Value:** your OpenRouter API key
5. Click **Deploy**
6. Done! Your app is live in ~90 seconds ✅

---

## Project Structure

```
coldcraft-ai/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts      # POST endpoint — calls OpenRouter
│   ├── globals.css           # Global styles, glassmorphism utilities
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Home page
├── components/
│   ├── Hero.tsx              # Landing hero section
│   ├── Generator.tsx         # Main form + results orchestration
│   ├── OutputCard.tsx        # Animated output card with copy/download
│   ├── Loading.tsx           # Skeleton loading state
│   ├── Navbar.tsx            # Fixed navigation bar
│   └── Footer.tsx            # Footer
├── lib/
│   └── openrouter.ts         # OpenRouter API client + prompt engineering
├── .env.local.example        # Environment variable template
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Tech Stack

| Tech | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| OpenRouter API | AI inference (GPT-4o) |

---

## Customization

### Change the AI model

In `lib/openrouter.ts`, update the `model` field:

```ts
model: "openai/gpt-4o",           // More capable, higher cost
model: "openai/gpt-4o-mini",      // Default — fast & affordable
model: "anthropic/claude-3-haiku", // Alternative
```

Browse all models at [openrouter.ai/models](https://openrouter.ai/models).

### Adjust the prompt

The system prompt in `lib/openrouter.ts` controls the output quality. Edit the `prompt` variable in `generateEmails()` to customize tone, structure, or add industry-specific instructions.

---

## License

MIT — use freely for personal or commercial projects.
