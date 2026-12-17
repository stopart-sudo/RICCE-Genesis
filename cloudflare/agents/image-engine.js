/**
 * RICCE Image Engine
 * Provider adapter for Cloudflare Workers AI text-to-image.
 * Generation is opt-in via RICCE_IMAGE_GENERATION_ENABLED=true.
 */

export const IMAGE_MODELS = Object.freeze({
  "flux-schnell": {
    id: "@cf/black-forest-labs/flux-1-schnell",
    label: "FLUX.1 Schnell",
    purpose: "fast drafts and coloring-page concepts"
  },
});

const MAX_PROMPT_LENGTH = 1000;

export function buildColoringPrompt({ prompt, entity, style } = {}) {
  const cleanPrompt = typeof prompt === "string" ? prompt.trim() : "";
  if (!cleanPrompt) return { valid: false, error: "É necessário fornecer uma descrição da imagem." };
  if (cleanPrompt.length > MAX_PROMPT_LENGTH) {
    return { valid: false, error: `A descrição não pode exceder ${MAX_PROMPT_LENGTH} caracteres.` };
  }

  const cleanEntity = typeof entity === "string" ? entity.trim().slice(0, 60) : "RICCE";
  const cleanStyle = typeof style === "string" ? style.trim().slice(0, 200) : "";
  const finalPrompt = [
    cleanPrompt,
    cleanStyle,
    "Create a printable coloring-book illustration: pure black ink line art on a clean white background, crisp closed contours, consistent fine outlines, no color, no grayscale, no gradients, no shadows, no lettering, no watermark, no page mockup. Centered portrait composition with generous white margins and clearly separated regions suitable for coloring.",
    `Creative contribution: ${cleanEntity}. The result must be original and suitable for commercial review.`
  ].filter(Boolean).join("\n\n");

  // Cloudflare FLUX.1 Schnell accepts prompts up to 2048 characters.
  if (finalPrompt.length > 2048) {
    return { valid: false, error: "A descrição final excede o limite de 2048 caracteres do modelo FLUX." };
  }

  return { valid: true, prompt: finalPrompt, entity: cleanEntity };
}

export async function generateImage(env, { prompt, model = "flux-schnell", entity, style } = {}) {
  if (env.RICCE_IMAGE_GENERATION_ENABLED !== "true") {
    return { ok: false, status: 503, error: "A geração de imagens está desactivada. Activar RICCE_IMAGE_GENERATION_ENABLED=true depois de rever os limites de utilização." };
  }
  if (!env.AI) return { ok: false, status: 503, error: "O binding Workers AI não está configurado." };

  const selected = IMAGE_MODELS[model];
  if (!selected) return { ok: false, status: 400, error: "Modelo de imagem não permitido." };

  const built = buildColoringPrompt({ prompt, entity, style });
  if (!built.valid) return { ok: false, status: 400, error: built.error };

  try {
    const result = await env.AI.run(selected.id, { prompt: built.prompt });
    const base64 = typeof result?.image === "string" ? result.image : "";
    if (!base64) return { ok: false, status: 502, error: "O fornecedor não devolveu uma imagem em base64." };
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    return {
      ok: true,
      bytes,
      contentType: "image/jpeg",
      model: selected.id,
      entity: built.entity,
      prompt: built.prompt
    };
  } catch (error) {
    return {
      ok: false,
      status: 502,
      error: "Falha na geração de imagem.",
      detail: String(error?.message || error).slice(0, 240)
    };
  }
}
