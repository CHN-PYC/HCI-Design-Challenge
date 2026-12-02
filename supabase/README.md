# Supabase food recognition

The `food-scans` Edge Function implements the API-06 image-recognition proxy. The browser calls it
with the public Supabase publishable key, while the upstream OpenAI-compatible credentials remain
server-side secrets.

## Required secrets

```bash
npx supabase@3.5.0 secrets set \
  OPENAI_COMPAT_BASE_URL="https://api.openai.com/v1" \
  OPENAI_COMPAT_API_KEY="..." \
  OPENAI_COMPAT_MODEL="..." \
  OPENAI_COMPAT_USER_AGENT="NutriPal-Prototype/1.0" \
  FOOD_SCAN_IP_SALT="..."
```

Optional limits:

```bash
npx supabase@3.5.0 secrets set \
  FOOD_SCAN_DAILY_LIMIT="20" \
  FOOD_SCAN_COOLDOWN_SECONDS="10"
```

`OPENAI_COMPAT_BASE_URL` points to an OpenAI-compatible API root without `/chat/completions`.
The model must accept image inputs and support Chat Completions. The function first requests
`json_schema`, then falls back once to `json_object` when the provider rejects structured output.

For gateways that require a session header, set `OPENAI_COMPAT_SESSION_HEADER` to the header name;
the function generates a UUID for each upstream request. Set `OPENAI_COMPAT_REASONING_EFFORT` when
the model supports controllable reasoning, and `OPENAI_COMPAT_MAX_TOKENS` when 900 output tokens
is not sufficient.

## Deploy

```bash
npx supabase@3.5.0 login
npx supabase@3.5.0 link --project-ref ublqmsxhbntagzmbblly
npx supabase@3.5.0 db push
npx supabase@3.5.0 functions deploy food-scans
```

The migration creates a service-role-only quota table. Images are forwarded once to the configured
vision provider in memory; they are never written to Storage or Postgres.

## Verify

```bash
npm run check:edge
```

The function accepts browser requests from `https://surpasshr.github.io`,
`https://gp.hrfuqiang.top`, and local HTTP origins on any Vite development port. Additional origins
can be added through the comma-separated `FOOD_SCAN_ALLOWED_ORIGINS` secret. `verify_jwt` remains
enabled; the browser uses the publishable Supabase key rather than the service-role key.

## OpenCode Go example

```text
OPENAI_COMPAT_BASE_URL=https://opencode.ai/inference/go/openai/v1
OPENAI_COMPAT_MODEL=deepseek-v4.1-flash
OPENAI_COMPAT_USER_AGENT=NutriPal-Prototype/1.0
OPENAI_COMPAT_SESSION_HEADER=x-opencode-session
OPENAI_COMPAT_REASONING_EFFORT=low
OPENAI_COMPAT_MAX_TOKENS=4000
```

OpenCode Go describes itself as a coding-oriented service and monitors traffic for abuse. Before
using it for a public food-scanning application, confirm that the workload is acceptable under the
current subscription terms; keep a second provider or the explicit demo fallback available.
