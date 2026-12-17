# RICCE — Cooperative project and revenue workflows

## Purpose
The 12 functional entities collaborate as a coordinated production network. Each project has a lead, contributors, task owners, dependencies and a human approval gate. The entities are AI roles sharing software infrastructure, not independent legal persons or autonomous businesses.

## Pilot portfolio
1. Colouring and activity book: research, theme development, art direction, page design, age/cultural review, production specification and final rights review.
2. Original audiovisual channel: audience research, concepts, scientific fact-check, nature research, script review, storyboard/production and release review.
3. Digital art and licensing: market research, visual system, variants, asset preparation, technical checks, rights review and commercial proposal.

## Cooperation rules
- Tasks are assigned by functional expertise, not rigid hierarchy.
- Every task declares dependencies; downstream work should not be considered ready until required inputs are reviewed.
- Entities can critique one another and record disagreements.
- Claims about demand, prices, views and revenue require dated evidence; otherwise they remain hypotheses.
- Use only original or properly licensed assets, fonts, music, voices and footage.
- Do not use engagement manipulation, spam, misleading identities or mass-produced low-value content.
- Do not assume that virality, sales, grants or monetisation will occur.

## Human approval gates
A human must approve account creation, legal/business registration, platform terms, public identity, publication, paid services, advertising, contracts, pricing commitments and financial transactions. Payments and taxes belong to the responsible human or legal entity.

## API
GET /api/collaboration/plan returns the current cooperative workflows in read-only form.
GET /api/resources/catalog returns resource hypotheses.
POST /api/resources/evaluate calculates a simple scenario from user-supplied assumptions only.
These routes do not execute external actions or persist commercial records.
