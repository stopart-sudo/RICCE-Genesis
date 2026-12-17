# RICCE — 12 Robust Agents on a Zero-Spend Design

## What has been implemented
The twelve official entity profiles have been expanded in `cloudflare/agents/profiles.js`. Every profile now defines:
- stable entity ID and name;
- domain and mission;
- functional identity;
- reasoning method;
- concrete responsibilities;
- communication voice;
- safety and epistemic guardrails.

The Worker now uses these full profiles when preparing the twelve individually labelled contributions. It also exposes:
- `GET /api/agents/profiles` — full profile directory.
- `GET /api/entities` — operational entity registry.
- `POST /api/dialogue` — one shared inference producing twelve distinct perspectives.

## Cost design
- No separate Worker, model deployment, API key, paid external API, or per-agent inference is created for each entity.
- All twelve profiles are configuration and prompt data; they do not themselves incur model inference charges.
- The current dialogue makes one shared Workers AI inference call for all twelve contributions.
- Cloudflare's published Workers AI allowance is 10,000 Neurons per day at no charge on Workers Free. Usage above this requires Workers Paid and is billed; on Workers Free, requests fail when the allowance is exceeded. Usage and current model eligibility must be checked in the Cloudflare dashboard.
- Therefore the design aims for zero additional spend and can operate within the free daily allowance, but it cannot promise unlimited free AI usage or guarantee that every request is free.
- No external autonomous background work is enabled by this change.

## Important distinction
The twelve entities are operational AI roles with different instructions and outputs. They are not twelve independent consciousnesses or twelve continuously running processes. They share one model call to minimise usage. Individual contributions are separated by entity ID in the response.

## Deployment and verification
Commits have been made to GitHub. Cloudflare deployment, live endpoints and runtime tests have not been verified. Do not claim that the updated agents are live until deployment and endpoint checks pass.

## Next free-first improvements
1. Add unit tests for profile completeness and response parsing.
2. Add a deterministic offline mode for profile listing, task templates, checklists and report formatting without AI calls.
3. Add a daily inference-call ceiling and fail-closed cost guard.
4. Only later consider D1, Queues and Cron; these must be checked against free-plan limits before enabling.
