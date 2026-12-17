# RICCE Image Engine

## Purpose

The Image Engine gives the RICCE entities a controlled route from a written visual brief to an image-generation model. The entities produce concepts and prompts; the Image Engine invokes the selected provider. It does not publish images or make purchases.

## Current implementation

- Module: `cloudflare/agents/image-engine.js`
- Provider: Cloudflare Workers AI, through the existing `AI` binding.
- Model: `@cf/black-forest-labs/flux-1-schnell` (FLUX.1 Schnell).
- Routes:
  - `GET /api/images/catalog`
  - `POST /api/images/generate`
  - `GET /api/images/gallery`
  - `GET /api/images/{id}`
  - `POST /api/images/{id}/approval`
- Generated image bytes are stored in R2; metadata is stored as JSON.
- New images start with `pending-review`; human approval changes the status to `approved-for-layout` or `rejected`.

## Required Cloudflare setup (not yet completed by code commits)

The Worker must be configured with an R2 bucket binding named `RICCE_ASSETS`, pointing to a bucket named `ricce-genesis-assets`. Create the bucket in Cloudflare R2, then add this binding in the Worker's Settings > Bindings:

- Variable name: `RICCE_ASSETS`
- Resource: R2 bucket
- Bucket: `ricce-genesis-assets`

Add these Worker variables/secrets:

- Secret `RICCE_IMAGE_API_KEY`: a random secret of at least 24 characters. Keep it private.
- Variable `RICCE_IMAGE_GENERATION_ENABLED`: set to `true` only after reviewing current usage limits and pricing.

Until the binding and secret exist, image generation/storage routes deliberately fail closed. The catalogue route remains readable and reports whether generation is enabled and storage is bound.

## API usage

All image routes except the catalogue require:

`Authorization: Bearer <RICCE_IMAGE_API_KEY>`

Catalogue:

```http
GET /api/images/catalog
```

Generate and save:

```http
POST /api/images/generate
Authorization: Bearer <secret>
Content-Type: application/json

{
  "entity": "Eidos",
  "model": "flux-schnell",
  "style": "Intricate geometric mandala",
  "prompt": "An original black-and-white coloring page featuring..."
}
```

The response contains a record ID and an image URL. Gallery returns up to 100 records. Approval:

```http
POST /api/images/<id>/approval
Authorization: Bearer <secret>
Content-Type: application/json

{ "approved": true }
```

## Cost and security

Workers AI uses model-specific usage rates and account quotas. Do not assume image generation is included in a free quota or unlimited. Check current official pricing before generating batches:
https://developers.cloudflare.com/workers-ai/platform/pricing/

The image generation switch defaults to disabled. The API key protects generation, gallery, image retrieval, and approval. Do not expose the API key in browser-side JavaScript or public pages. A future authenticated dashboard should proxy these calls securely.

## Current limitations

1. R2 bucket and binding must be created/configured in Cloudflare dashboard; repository changes cannot create the user's Cloudflare resources.
2. API secret and enablement variable must be set by the account owner.
3. No public image-generation UI is included yet.
4. No automatic print-resolution, bleed, or DPI validation.
5. Text rendered inside generated images may be unreliable; add titles and page numbers during layout.
6. No publication, storefront upload, spending, or sales actions are performed.

## Next steps

1. Complete the R2 binding and secret setup in Cloudflare.
2. Add a private dashboard that never exposes the API key to the browser.
3. Add print checks (A4/US Letter, margins, line clarity, 300 DPI export).
4. Add batch workflows with a strict daily generation budget and a human stop switch.
