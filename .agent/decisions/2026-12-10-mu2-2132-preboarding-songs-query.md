---
date: 2026-12-10
branch: feat/MU2-2132-preboarding-songs-query
pr: https://github.com/railroadmedia/musora-content-services/pull/1126
status: open
tags: [[feature]]
related: [[2026-08-28-mu2-1877-marketing-sanity-queries]], [[2026-07-17-onboarding-statuses]]
---

# Preboarding songs query and onboarding song types

## Context
Song in 7 Days (epic MU2-2091, story MU2-2092) adds a "Choose a Song" step to preboarding on Drumeo, Pianote and PlayBass. MPF and MusoraApp need the songs each brand offers in that step, with an audio snippet to preview, and they need to read and send the chosen song and the A/B arm on the onboarding row. The songs used to be a hardcoded list; MU2-2097 replaces it with a `preboarding-song` document type in the Sanity marketing workspace (brand, `song_railcontent_id`, `audio_snippet` MP3 file, `order`).

## Decision
- `fetchPreboardingSongs(brand)` in `src/services/marketing/marketing.ts` returns `{ song_id, audio_snippet_url }[]` ordered by `order asc`. `song_id` is the document's `song_railcontent_id`, because MCS, MPF and MusoraApp fetch content by `railcontent_id`, so clients load the rest of the song metadata with the existing fetchers. The query builder `preboardingSongsQuery` is excluded from the generated index.
- A failed query resolves to `[]`, following `fetchPromotionalCampaigns`.
- `OnboardingSteps` in `src/services/user/onboarding.ts` gets `song?: number` (the chosen song's `railcontent_id`) and `song_test_variant?: 'control' | 'song'`. MPB sets the arm once and stores it in `steps.song_test_variant`; clients read it from there, never from the feature flag. The exposure row in MPB's database records the draw.
- `PreboardingSongDocument` in `src/lib/sanity/types/marketing.d.ts` is generated with `tools/generate-sanity-types.cjs` from the marketing schema export of the MU2-2097 branch.

## Alternatives Considered
- A `song` reference field on `preboarding-song`. Rejected in MPB: `song` exists only in the publishing workspace, so a reference from the marketing workspace failed studio schema compilation ("Unknown type: song"). The type stores `song_railcontent_id` instead, and the query returns it without dereferencing.
- Using the Sanity `_id` string as the song id. Rejected: the existing content fetchers key on `railcontent_id`, and the user confirmed MPB's song config uses it too.
- A top-level `song_test_variant` field on the `Onboarding` type. Rejected: MPB returns the arm inside `steps`, so a top-level field would describe data the API does not send.
- Returning `Either` like the other marketing fetchers. Rejected in favour of the promotions pattern: an empty list is a usable result for the song step, and clients don't need to unwrap it.

## Process Notes
- The types were generated with `tools/generate-sanity-types.cjs` from the marketing schema export. The export was taken from the first MU2-2097 draft, and its `song` field was then swapped for the final `song_railcontent_id` field from MPB PR #2316, because that branch wasn't checked out locally.
- The query has not run against real Sanity, because the type isn't deployed. Unit tests cover the built GROQ and a mocked Sanity response.

## Consequences
- MPF and MusoraApp can build the song step once a new MCS version is published.
- If MU2-2097 changes the schema before it merges, `marketing.d.ts` must be regenerated.
- MPB's song config must key songs by `railcontent_id` to match `steps.song`.
