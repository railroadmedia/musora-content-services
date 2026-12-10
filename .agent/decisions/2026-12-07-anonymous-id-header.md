---
date: 2026-12-07
branch: feat/anonymous-id-header
pr: https://github.com/railroadmedia/musora-content-services/pull/1122
status: open
tags: [[feat]]
related: []
---

# Send a per-device anonymous id as X-Anonymous-Id

## Context
MPB assigns a sticky feature flag variant to a guest by its `X-Anonymous-Id` header and moves that assignment to the user after signup when the same header arrives on a signed-in request. MCS sent no such header, so neither MPF nor MusoraApp could take part.

## Decision
- MCS owns the id in `feature-flags/anonymous-id.ts`: a UUID v4 created on first use and saved under `musora-anonymous-id` through `globalConfig.localStorage`. A stored value that is not a UUID is replaced.
- `initializeService` starts loading it. `DefaultHeaderProvider` adds `X-Anonymous-Id` once it is loaded, so every `HttpClient` request carries it, signed in or not.
- The flags client awaits the load before fetching, because MusoraApp's `AsyncStorage` is async and the header provider is sync.
- The id is never reset on logout. MPB only claims rows no user owns yet, so a shared device cannot move one user's assignments to another.
- MCS stores no link to the user. MPB makes the link when a signed-in request carries the id.

## Alternatives Considered
- The host app owns the id and passes it in config: duplicate generate-and-save code in MPF and MusoraApp, and `initializeService` replaces config wholesale, so a missed field drops the header.
- Reusing the sync client id: the sync context only exists after login, MPF's id is not a UUID, and MusoraApp's is not persisted.
- `crypto.randomUUID`: not available in React Native without a polyfill.

## Consequences
- Requests sent in the first moments after boot on MusoraApp, before storage answers, go without the header. Login and signup come later, so the claim is not affected.
- When storage is blocked, no id is sent and guests get no flag assignments.
- Requests outside `HttpClient` do not send it: the audio recording stop beacon in MCS, and MPF's own services (account setup among them). The claim still happens on the next signed-in flag read.
- MPB CORS already allows all headers.
