---
date: 2026-12-11
branch: fix/TP-1543-remove-record-user-activity
pr: https://github.com/railroadmedia/musora-content-services/pull/1127
related: https://github.com/railroadmedia/musora-platform-backend/pull/2331
status: open
tags: [[security]]
---

# Remove recordUserActivity

## Context
TP-1543 found that `POST /api/user-management-system/v1/activities` stored whatever `user_id` the caller sent. Activities are written server-side, by the content-progress listener and the comment and post observers. `recordUserActivity` was the only client of that route. Its docblock example even passed `user_id`. Across every branch and the full history of MCS, MPF and MusoraApp, nothing ever called it. The companion musora-platform-backend change removes the route.

## Decision
Remove `recordUserActivity` from `src/services/userActivity.js` and regenerate `src/index.js` and `src/index.d.ts` with `npm run build-index`.

## Alternatives Considered
- Keeping the function and dropping `user_id` from its docs. The backend route is gone, so the function would only ever get a 405.

## Consequences
- This is a breaking change to the package's exports, but there are no callers in MPF or MusoraApp. It can be released before or after the backend change.
