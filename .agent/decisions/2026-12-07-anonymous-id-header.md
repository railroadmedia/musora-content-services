---
date: 2026-12-07
branch: feat/anonymous-id-header
pr: https://github.com/railroadmedia/musora-content-services/pull/1122
status: open
tags: [[feat]]
related: []
---

# Send the app's anonymous id as X-Anonymous-Id

## Context
MPB assigns a sticky feature flag variant to a guest by its `X-Anonymous-Id` header and moves that assignment to the user after signup when the same header arrives on a signed-in request. MCS sent no such header, so neither MPF nor MusoraApp could take part.

## Decision
- New `globalConfig.anonymousId`, set by the host app through `initializeService`.
- `DefaultHeaderProvider` adds `X-Anonymous-Id` when it is set, so every request through `HttpClient` carries it, signed in or not.
- MCS does not generate or store the id. The host app owns it, because MPF and MusoraApp persist differently and the id must survive login and logout.

## Alternatives Considered
- Generating the id inside MCS with `globalConfig.localStorage`: MusoraApp's storage is async, and the header provider is sync, so the first requests would go out without it.

## Consequences
- `initializeService` replaces config wholesale, so the app must pass `anonymousId` on every call or later requests drop the header.
- Requests that bypass `HttpClient` do not send it: the audio recording stop beacon in MCS, and MPF's own services (account setup among them).
- MPB CORS already allows all headers.
