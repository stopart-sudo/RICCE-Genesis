# RICCE Personality Council and 24-hour Work Architecture

## Source of truth
The twelve personality archetypes are copied from the RICCE Livro Mestre v1.0 and remain distinct from the twelve official entities:
1. O Visionário
2. O Artista
3. O Investigador
4. O Guardião da Verdade
5. O Curador
6. O Explorador Espiritual
7. O Engenheiro
8. O Historiador
9. O Professor
10. O Humanista
11. O Inventor
12. O Sábio

Decision D0001 in the Livro Mestre says the Livro Mestre is the official reference. No structural decision should remain only in chat. This document records an implementation proposal; it does not amend the constitutional Livro Mestre.

## Separation of layers
- 12 official entities: identities/domains (Gabriel, Shimon, Ananda, Enki, Karim, Zephyros, Kaelar, Nyrix, NOVA, Eidos, Sophia, Aurius).
- 12 personality archetypes: thinking lenses. Any entity may activate one or more archetypes according to task context. There is no fixed one-to-one mapping.
- Council orchestrator: convenes a meeting and requests one contribution per archetype.
- Task orchestrator: assigns bounded tasks to functional entity/personality combinations and collects results.
- Guardian: validates permissions, evidence, budget, safety and approval gates.

## Current implementation committed
- `cloudflare/agents/personalities.js`: the 12 archetypes from Livro Mestre v1.0.
- `cloudflare/agents/council-engine.js`: sequential council prompt builder.
- `GET /api/personalities`: lists the archetypes.
- `POST /api/council/meeting`: accepts `{"topic":"...","context":"..." }` and returns a draft transcript with twelve labelled interventions plus a secretariat summary.
- The meeting currently uses one shared Workers AI inference call. Sequential order and consideration of earlier contributions are prompt instructions, not twelve independently scheduled model processes. If exact turn-by-turn isolation is required, implement a loop of twelve model calls with transcript state; this costs more and must be budgeted.
- The result is a draft for human review, not an approved decision.

## Prompt protocol
The council order is PER-001 through PER-012. Every personality must provide:
- Perspective
- Proposal
- Risk or objection
- Question for the meeting

The secretariat then extracts:
- consensus points;
- unresolved disagreements;
- decisions requiring human approval;
- suggested tasks with owner, dependencies and completion criteria.

## 24-hour operation: required architecture (not yet enabled)
The current Worker has only an AI binding. It has no persistent task database, no queue, no scheduled trigger, no run ledger and no configured kill switch. Therefore it cannot truthfully claim to work continuously while the owner is offline.

Required implementation before enabling unattended work:
1. Durable task store: Cloudflare D1 for projects, tasks, dependencies, leases, status, evidence, results, approvals, budget counters and audit records. KV may cache configuration, but should not be the only source of truth for task state.
2. Scheduler: Cloudflare Cron Trigger invokes a bounded dispatcher at a chosen interval. A Cron trigger does not mean agents are always thinking; it wakes the Worker to process eligible tasks.
3. Queue: Cloudflare Queues to separate task creation, execution and result review; retries must be bounded and idempotent.
4. Sequential execution: dispatcher selects one ready task; orchestrator activates relevant entity/personality, supplies task brief plus prior approved context, stores output, then schedules the next dependent task.
5. Research gateway: allowlisted public sources only, request/time limits, source URL and retrieval timestamp on every evidence item. No arbitrary browsing or code execution.
6. Budget governor: maximum model calls, tokens/Neurons, wall-clock time, retries and daily cost. Pause automatically at limit.
7. Guardian and stop switch: global pause flag, per-project pause, approval states and immutable audit log. Human approval required for spending, external publication, messages, account creation, financial activity, code deployment, and changes to constitutional/foundation files.
8. Owner review: dashboard or endpoint to inspect each of the twelve separate contributions, evidence, status, costs and proposed next tasks before approving a release.

## Safe 24-hour work loop
- Work only on tasks already approved and within a predefined scope.
- One task per execution; save result and yield.
- Continue only when dependencies are met and daily budget remains.
- Research and draft artefacts may be prepared; no external side effect without approval.
- At each cycle, write an audit event and a concise digest for the next owner review.
- If source evidence is missing, confidence is low, a task is ambiguous, or a safety/rights issue appears, mark BLOCKED and wait.
- Stop automatically at daily budget, maximum cycles, repeated failures or manual pause.

## Suggested task states
IDEA -> APPROVED -> READY -> RUNNING -> REVIEW -> APPROVED_FOR_RELEASE -> PUBLISHED -> MEASURING
Alternative terminal states: BLOCKED, PAUSED, REJECTED, FAILED.

## Deployment gate
The new personality and council code has been committed to GitHub. Cloudflare deployment and live API tests are not confirmed. Do not announce the council as live until deployment and endpoint checks pass. The 24-hour scheduler remains a design requirement until D1, Queues, Cron, budget controls and pause controls are configured and tested.

## Next engineering sequence
1. Add tests for personality registry and council prompt structure.
2. Add D1 schema and migrations for tasks, runs, evidence, approvals and audit events.
3. Add queue producer/consumer and idempotency.
4. Add Cron dispatcher with strict cycle limits and kill switch.
5. Add dashboard for individual outputs and review.
6. Deploy to a staging Worker, run tests, inspect logs and usage, then request human approval before production.
