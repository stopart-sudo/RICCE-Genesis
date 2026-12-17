# RICCE Image Engine

## Purpose

The Image Engine gives the RICCE entities a controlled route from a written visual brief to an image-generation model. The entities produce concepts and prompts; the Image Engine invokes the selected provider. It does not make the entities autonomous publishers.

## Current implementation

- Module: `cloudflare/agents/image-engine.js`
- Provider: Cloudflare Workers AI, through the existing `AI` binding.
- Default model key: `flux-schnell` (`@cf/black-forest-labs/flux-1-schnell`).
- Alternative model key: `flux-klein-4b` (`@cf/black-forest-labs/flux-2-klein-4b`).
- Routes:
  - `GET /api/images/catalog`
  - `POST /api/images/generate`
- Output: image/png response.
- Storage: not implemented. The caller receives the generated image; no R2 bucket or permanent gallery is configured.

## Enablement and cost protection

Image generation is disabled unless the Worker environment variable `RICCE_IMAGE_GENERATION_ENABLED` is exactly `true`. This is an intentional safety switch. Enable it only after checking the account's Workers AI limits and billing settings.

Workers AI has a daily free allocation, but it is shared across applicable model usage and is not an unlimited image-generation entitlement. Image models have model-specific usage rates. Check the current official pricing before generating batches:
https://developers.cloudflare.com/workers-ai/platform/pricing/

Do not assume the text-generation allowance and image-generation allowance are separate or that every model is free. Monitor usage in the Cloudflare dashboard. The feature has no built-in per-user rate limiter yet; do not expose it publicly until rate limiting or authenticated access is added.

## API usage

Catalog:

```http
GET /api/images/catalog
```

Generate:

```http
POST /api/images/generate
Content-Type: application/json

{
  "entity": "Eidos",
  "model": "flux-schnell",
  "style": "Intricate geometric mandala",
  "prompt": "An original black-and-white coloring page featuring..."
}
```

The endpoint validates prompt length, restricts model selection to the allowlist, and adds a printable coloring-page instruction block. It returns PNG bytes directly. The image must be reviewed before commercial use.

## Current limitations

1. No permanent image storage or asset library.
2. No UI for submitting briefs or previewing generated images.
3. No built-in rate limiting or user authentication for the generation route.
4. No automatic print-resolution or bleed validation.
5. Text rendered inside generated images may be unreliable; add titles and page numbers during layout, not in the image prompt.
6. No publication, storefront upload, spending, or sales actions are performed.

## Next steps

1. Add rate limiting and authenticated access before public enablement.
2. Add R2 storage with explicit retention and ownership metadata.
3. Add a private review gallery and approval states.
4. Add print checks (A4/US Letter, margins, line clarity, 300 DPI export).
5. Add a batch workflow with a strict daily generation budget and a human stop switch.
