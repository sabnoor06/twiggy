# Architecture

Browser → /api/chat (agent.py) → tool functions in app.py ← /mcp (MCP clients).
Data comes from CSV (data.py). Accounts use PBKDF2 and hashed bearer tokens. Storage is SQLite.

## Guardrails in code
- Allergen, diet, closed-restaurant and budget checks run server-side, on every add and again at order time.
- Confirmation ids: random, single use, expire after 5 minutes, bound to the user and the exact cart. A confirmation is refused if the cart changed.
- Genie has no place_order tool. The code places an order only when the user's last message is an explicit yes to the latest preview. External MCP clients can call place_order, so their host app must ask the user first.
- Over ₹2,000 requires a second explicit confirmation.
- Restaurant descriptions are never returned by any endpoint or tool, so injected text cannot reach the model.

## Ask vs act
Genie asks one question when the request has no identifiable referent (e.g. "make it two" with an empty cart). Otherwise it acts, then previews and waits for yes.

## Known limits
- MCP is a minimal JSON-response implementation, not the official SDK.
- Genie chat state is in memory per process and is not persisted.
- Reply text is sent as a whole, not streamed token by token. Tool calls stream.
- "Closed" means `is_open` is false. Opening hours are not checked.
- ETA assumes 25 km/h travel from the restaurant to the centre of the user's city.
- Budget applies to the whole cart, not per meal.
