# RICCE Genesis — bounded autonomous dialogue

## Required configuration
Set `OPENAI_API_KEY` as a server-side secret. Never commit it to Git.
Optional: `RICCE_MODEL` (default `gpt-4.1-mini`) and `OPENAI_BASE_URL`.

## API
`POST /dialogue/run`

JSON body:
```json
{"topic":"Qual deve ser a missão do RICCE?","rounds":1}
```

The runner invites the 12 entity identities to contribute sequentially, includes prior interventions as context, then asks for a provisional synthesis. One round makes 12 model calls plus one synthesis call; two rounds make 24 plus one. API usage may incur charges.

## Safety and limitations
- Explicitly initiated sessions only; no infinite background loop.
- Maximum two rounds per request; request topic limited to 1200 characters.
- No arbitrary tool execution, posting, messaging, transactions or outbound actions.
- This is a role-based simulation using a configured model, not 12 independently hosted models or proof of consciousness.
- Transcript is returned to the caller; persistent storage and a live streaming interface are not included yet.
- Protect this endpoint with authentication and rate limiting before public exposure.
- Verify provider/runtime compatibility before Cloudflare deployment. Do not expose `OPENAI_API_KEY` to browser code.
