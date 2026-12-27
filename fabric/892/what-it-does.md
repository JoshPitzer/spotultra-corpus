---
plane: Fabric
spotultra_id: "892"
operation_id: MicrosoftIQ_Retrieve
capability: microsoft-iq/microsoft-iq/retrieve
method: POST
path: /v1/microsoftIQ/retrieve
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 892 — MicrosoftIQ_Retrieve

## Operation

POST `/v1/microsoftIQ/retrieve` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Takes a natural-language query and returns the organization's Microsoft IQ context most relevant to it, ranked by relevance, for grounding applications and agents. It names no Playbook: it searches all the Microsoft IQ context the caller can see, and returns a result only when the caller holds an effective section role of *User* or *Curator* on the section it came from.

The body needs `query.text` (non-empty) and may set `tokenBudget`, the most tokens the returned summaries may total (at least 1, default 2048); only results that fit are returned.

## What it returns or changes

This call is synchronous and read-only. The 200 response has `results`, at most 50, each with `identifier` (a stable SHA-256 hex digest of the normalised source path, for correlating or de-duplicating across queries), `type` (a media type such as `application/agent-instructions`), `score` (opaque and relative; not comparable across queries; may be null), `tokenCount`, `rank` (0 is the most relevant), `lexicalMatch` and `data` (`summary` text and `uri`, a typed pointer to the fuller content or null). When nothing relevant and permitted is found, `results` is empty and the status is still 200.

## Who can call it and at what scope

Results are computed for the calling identity across the tenant. No resource role is required; a caller with no qualifying section role gets an empty result. Delegated scope: MicrosoftIQ.Read.All. Users, service principals and managed identities are all supported.

## Limitations

Microsoft IQ is in Preview. At most 50 results. There is no pagination, no control of the result count, no filtering or sorting, and no scoping to a Playbook, section or workspace. `InternalError` is a documented error. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
