# ImpactLens

News tells you what happened. ImpactLens tells you what it means for you.

Paste an Indian policy or business story, pick who you are (student, salaried, small business owner, founder or investor), and get the same story read from your side: a plain summary, the effect on you, what changes soon and later, risks, opportunities and next steps.

**Live:** https://impact-lens-ai.vercel.app

## How it works

1. You paste text and pick a reader. Nothing is uploaded.
2. The built-in reader, [`quickReading.ts`](src/lib/quickReading.ts), looks for ten topics it knows: income tax, GST, labour law, loans, prices, exams, small business, startups, markets and insurance.
3. It answers with notes written by hand for that topic and that reader, and quotes the summary from your own text. If it finds no topic it knows, it says so.

There is also an AI reader, a Supabase Edge Function in [`analyze-news`](supabase/functions/analyze-news/index.ts) that asks Gemini for the same structure. It is switched off on the live site. To use it, set up your own Supabase project and put `VITE_AI_READER=on` in `.env`; the built-in reader stays as the fallback.

ImpactLens can't open links, so paste the article's text.

## Built with

React, TypeScript, Vite and Tailwind CSS. The paper is one crumpled texture blended into each colour (`src/index.css`), and the newspaper unfolds with CSS 3D.

## Run it

```bash
git clone https://github.com/SUPREME-AKASH-DEVELOPER/impact-lens-ai.git
cd impact-lens-ai
npm install
npm run dev
npm test
```

Only the AI reader needs keys: `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env`. The Edge Function needs `LOVABLE_API_KEY` set as a Supabase secret; never put it in `.env` with a `VITE_` prefix.

## Team

Debugging Hearts: Akash Lakhwan (lead) and Ayush Bansal.
