# RICCE Image Engine

## Purpose

The Image Engine gives the RICCE entities a controlled route from a written visual brief to an image-generation model. The entities produce concepts and prompts; the Image Engine invokes Cloudflare Workers AI. It does not publish images or make purchases.

## Current implementation

- Module: `cloudflare/agents/image-engine.js`
- Provider: Cloudflare Workers AI, through the existing `AI` binding.
- Model: `@cf/black-forest-labs/flux-1-schnell` (FLUX.1 Schnell).
- Storage: Cloudflare Workers KV, through the `RICCE_ASSETS_KV` binding.
- Routes:
  - `GET /api/images/catalog`
  - `POST /api/images/generate`
  - `GET /api/images/gallery`
  - `GET /api/images/{id}`
  - `POST /api/images/{id}/approval`
- Image bytes and JSON metadata are stored under separate KV keys.
- New images start with `pending-review`; human approval changes the status to `approved-for-layout` or `rejected`.
- Image endpoints remain protected by the `RICCE_IMAGE_API_KEY` secret. Never expose this key in browser-side JavaScript.

## Required Cloudflare setup

No R2 bucket or R2 billing setup is required.

Create a Workers KV namespace in the existing Cloudflare account:

1. Open Workers & Pages > KV.
2. Create a namespace named `RICCE-IMAGE-ASSETS`.
3. Open the `ricce-genesis` Worker > Settings > Bindings.
4. Add a KV Namespace binding:
   - Variable name: `RICCE_ASSETS_KV`
   - KV namespace: `RICCE-IMAGE-ASSETS`
5. Keep or create the Worker secret `RICCE_IMAGE_API_KEY` (at least 24 random characters). Do not send it in chat.
6. Keep `RICCE_IMAGE_GENERATION_ENABLED` unset or false until the model's current pricing and account limits have been reviewed.

The KV namespace ID is account-specific and must be selected in the Cloudflare dashboard; it cannot safely be guessed or committed to `wrangler.toml`.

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

The response contains a record ID and image URL. Gallery returns up to 100 records. Approval:

```http
POST /api/images/<id>/approval
Authorization: Bearer <secret>
Content-Type: application/json

{ "approved": true }
```

## Storage limits and costs

Workers KV has plan-specific quotas and limits, including a maximum value size. Generated image files must remain within the current KV value-size limit. KV is suitable for small, low-volume assets and metadata, not a high-volume image library. Check current Cloudflare Workers KV pricing and limits before enabling generation or producing batches:

https://developers.cloudflare.com/kv/platform/pricing/
https://developers.cloudflare.com/kv/platform/limits/

Workers AI has separate model-specific usage rates. Do not assume image generation is included in a free text quota or is unlimited:

https://developers.cloudflare.com/workers-ai/platform/pricing/

## Security and limitations

1. Creating the KV namespace and binding still requires the account owner to select the namespace in Cloudflare.
2. The API secret and generation switch are separate from the KV binding.
3. No public image-generation UI or phone-download gallery is included yet.
4. No automatic print-resolution, bleed, or DPI validation.
5. Text rendered inside generated images may be unreliable; add titles and page numbers during layout.
6. No publication, storefront upload, spending, or sales actions are performed.
7. KV is not a permanent substitute for object storage if the image collection grows significantly.

## Next steps

1. Create and bind the KV namespace.
2. Verify `GET /api/images/catalog` reports KV storage as available.
3. Add a private interface that never exposes the API key to the browser.
4. Add image preview and explicit download-to-device controls.
5. Add print checks (A4/US Letter, margins, line clarity, 300 DPI export).
