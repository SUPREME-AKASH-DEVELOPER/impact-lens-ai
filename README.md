# ImpactLens

News tells you what happened. ImpactLens tells you what it means for you.

Paste an Indian policy or business story, pick who you are (student, salaried, small business owner, founder or investor), and get the same story read from your side: a plain summary, the effect on you, what changes soon and later, risks, opportunities and next steps.

**Live:** https://impact-lens-ai.vercel.app

## How it works

1. The page sends your text and chosen reader to a Supabase Edge Function, [`analyze-news`](supabase/functions/analyze-news/index.ts).
2. The function asks Gemini, through the Lovable AI gateway, for a fixed JSON structure.
3. The page lays that structure out. Reading the same text as the same person again uses the copy already in memory.

The opening lens is a hand-written example, so it costs no AI calls. ImpactLens can't open links, so paste the article's text.

## Built with

React, TypeScript, Vite, Tailwind CSS, Supabase Edge Functions and Gemini.

## Run it

```bash
git clone https://github.com/SUPREME-AKASH-DEVELOPER/impact-lens-ai.git
cd impact-lens-ai
npm install
npm run dev
```

`.env` needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. The Edge Function needs `LOVABLE_API_KEY` set as a Supabase secret; never put it in `.env` with a `VITE_` prefix.

## Team

Debugging Hearts: Akash Lakhwan (lead) and Ayush Bansal.
