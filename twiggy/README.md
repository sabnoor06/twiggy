# Twiggy Genie

Python 3.10+, no third-party packages.

    python test_app.py        # data checks and guardrail tests
    python app.py             # http://localhost:8000

Genie chat needs an OpenAI-compatible tool-calling LLM:

    export LLM_BASE_URL=https://api.groq.com/openai/v1
    export LLM_API_KEY=...
    export LLM_MODEL=...

## Data
`data/restaurants.csv` and `data/dishes.csv` are the source. The app reads the CSVs, and `data.verify()` checks them against the JSON on startup. `data/intents.json` is used by `evals.py`. IDs are unchanged.

## Test token and MCP
    curl -X POST localhost:8000/api/eval/token -d '{"diet":"veg","allergens":["peanut"],"city":"Bengaluru","budget":500}'

MCP Inspector or Claude Desktop: Streamable HTTP, URL `http://localhost:8000/mcp`, header `Authorization: Bearer <token>`.

## Evals
    python evals.py http://localhost:8000

Runs all 40 intents end to end and prints success, violations, tool calls, latency and cost. The checks are heuristic: they don't judge dish relevance or how the injection was handled beyond the code guards.

**Results: not yet run.** Paste the output here once you have it.

## Deploy
### Vercel

1. Import `sabnoor06/PortFolio` in Vercel and set the project Root Directory to `twiggy`.
2. Set the framework preset to **Other**.
3. Add these environment variables in Project Settings:
   - `LLM_BASE_URL`: `https://api.groq.com/openai/v1`
   - `LLM_API_KEY`: your Groq API key
   - `LLM_MODEL`: a Groq model available to your account, such as `openai/gpt-oss-120b`
4. Deploy. The app is served through the Python function in `api/index.py`.

Do not commit API keys. Configure them in the Vercel dashboard and redeploy after changing them.

**Storage limitation:** the current app uses SQLite. Vercel's function filesystem is temporary and is not shared durable storage, so accounts, carts, and orders can disappear after a cold start or differ across instances. This deployment is suitable for a public demo; use a managed persistent database before relying on it for real users or orders.

For a persistent local/container deployment, set `DB` to a durable path and start with `python app.py` (which reads `PORT`).
