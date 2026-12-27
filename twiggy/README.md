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
Start command `python app.py` (reads `PORT`). Serve over HTTPS. Set `DB` to a persistent disk path.
