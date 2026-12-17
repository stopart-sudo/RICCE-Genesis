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


## Expanded 12-collaborator workstreams
The directory endpoint GET /api/collaboration/directory exposes the 12 role profiles and six coordinated workstreams:
- Websites and digital publishing.
- Video and media monetisation.
- Print-on-demand and digital goods.
- Mining profitability research.
- Investment research.
- Grants and partnerships.

Mining and investment are research-only in this release. Mining calculations must include hardware ownership/permission, energy consumption, electricity price, pool/network fees, difficulty and asset-price volatility. No mining runs on Cloudflare Workers or third-party resources.

Investment research uses dated public information, scenario analysis, fees, liquidity and downside risk. It does not place orders, manage wallets, custody assets or promise returns. Any real investment decision remains with the human owner. I'm not a financial advisor.

## Financial and legal safeguards
All revenue, bank accounts, platform payouts and contracts belong to a responsible human or legally constituted organisation. No entity may open accounts, transfer funds, publish, spend, trade, mine or enter agreements without explicit human approval.
