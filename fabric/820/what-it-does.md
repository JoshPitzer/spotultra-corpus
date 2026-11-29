---
plane: Fabric
spotultra_id: "820"
operation_id: Feedback_Search_Feedback_(beta)
capability: agents/data-agent/search-feedback
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/search?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 820 — Feedback_Search_Feedback_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/search?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Searches the feedback that users submitted about a Fabric data agent, returning a filtered, sorted and paginated list of feedback summaries.

## What it returns or changes

The optional body filters and sorts the first page: `search` (free text over comment, feedback ID and submitter email or user ID), `startSubmittedDateTime` and `endSubmittedDateTime` (inclusive bounds), `filter` (`channels`, `products`, `platforms`, `feedbackTypes`; values within one list are ORed, lists are ANDed), `sortBy` (`SubmittedDateTime`) and `sortOrder` (default `Descending`). `pageSize` sets the first page size (1 to 9,999, default 50). Returns 200 with a `value` array of summaries (`id`, `comment`, `submittedDateTime`, `feedbackType`, `submitter`, `aiContext` prompt and response, `hasAttachments` and more) plus `continuationToken` and `continuationUri`. The next page is fetched by posting to `continuationUri` without a body or `pageSize`; the token is valid for 24 hours. Feedback can contain personal information, including comments, prompts, responses and details about the submitter, and only feedback the submitter agreed to share with the data agent's creators is returned.

## Who can call it and at what scope

The read is scoped to one data agent. The caller must have write permission on the Fabric data agent. Required delegated scopes: DataAgent.ReadWrite.All or Item.ReadWrite.All. Only user identities are supported; service principals and managed identities cannot call it.

## Limitations

This is part of a Beta release: callers must pass the `beta` query parameter exactly once set to `true` (otherwise a generic 404 is returned), it may change, and it is not recommended for production use. Feedback for Fabric data agents in Microsoft Copilot is also in Preview. Unknown body properties, control characters in values, and repeated or empty `pageSize` or `continuationToken` values return `400 InvalidInput`. Service principals and managed identities are not supported. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
