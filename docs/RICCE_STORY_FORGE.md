# RICCE Story Forge
## Oficina colaborativa de histórias ilustradas e livros de colorir

The Story Forge is a functional orchestration module, not a thirteenth official entity. It coordinates the existing twelve RICCE entities through one shared inference engine.

### New module
- `cloudflare/agents/story-forge.js`
- `COLORING_STORY_ROLES`: story contribution for each of the 12 entities.
- `COLORING_BOOK_SERIES`: initial catalogue of three colouring-book series.
- `getColoringStoryPlan()`: returns the workflow and contributor directory.
- `createColoringStoryPrompt(input)`: prepares an editorial prompt for a selected series.

### Worker endpoints
- `GET /api/stories/coloring/plan`: returns the series, roles, workflow and guardrails.
- `POST /api/stories/coloring/create`: accepts JSON such as `{"seriesId":"CB-001","idea":"Uma rena encontra uma estrela perdida."}` and returns an unapproved draft story.

### The twelve story roles
1. Gabriel — compassion, hope and moral arc.
2. Shimon — memory and cultural context.
3. Ananda — calm pacing and contemplative moments.
4. Enki — ancient myth inspiration, separated from historical fact.
5. Karim — hospitality, cultural encounters and justice.
6. Zephyros — stars and astronomy.
7. Kaelar — animals, plants and ecosystems.
8. Nyrix — mystery and imagined worlds.
9. NOVA — narrative structure, continuity and illustration prompts.
10. Eidos — settings, objects and visual consistency.
11. Sophia — logic, coherence and critical editing.
12. Aurius — crystals, ornament and symbolic motifs.

### Initial series
- CB-001: O Natal Encantado da Floresta — 24-page family/children's concept.
- CB-002: A Viagem dos Animais às Doze Estações — 30-page family/adult concept.
- CB-003: Mandalas da Serenidade — 30-page teen/adult concept.

### Editorial workflow
Concept -> contributions -> unified story -> page-by-page outline -> illustration prompts -> continuity and age-appropriateness review -> human approval -> print production.

### Constraints
- One shared model inference, not twelve independent agents or twelve separate model calls.
- Draft generation does not publish or create marketplace listings.
- Human approval is required before publication, spending or external commitments.
- All illustrations must be original. Do not copy protected works, characters, brands or distinctive living-artist styles.
- Distinguish history/science from fantasy and symbolism.
- Avoid medical or therapeutic claims about colouring.

### Deployment and verification
The module and Worker routes have been committed to the repository. Cloudflare deployment and live endpoint execution have not yet been confirmed. No claim is made that the endpoints are live until verified.
