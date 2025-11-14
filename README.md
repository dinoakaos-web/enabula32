Enabula 2.0 - Next.js App Router (polished UI)

How to run locally:
1. cp .env.example .env and fill keys (OPENAI_API_KEY, FLUX_API_KEY, STABILITY_API_KEY)
2. npm install
3. npm run dev
4. Open http://localhost:3000

Deploy to Vercel:
- Push repository to GitHub (root must contain /app folder)
- In Vercel, import the repo, set Environment Variables (same keys), and Deploy.

Notes:
- No API keys are included in this package.
- Flux and Stability calls expect keys in .env.
