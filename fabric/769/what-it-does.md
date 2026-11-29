---
plane: Fabric
spotultra_id: "769"
operation_id: Feedback_Get_Feedback_(beta)
capability: agents/data-agent/get-feedback
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 769 — Feedback_Get_Feedback_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one feedback record for a Fabric data agent, including the comment, the AI context (prompt, response and chat history) and details about who submitted it. The record is identified by the `id` returned by fabric/820.

## What it returns or changes

Returns 200 with the record: `id`, `comment`, `app`, `submittedDateTime`, `feedbackType`, `feedbackSubType`, `submitter`, `channel`, `platform`, `product`, `aiContext` (`prompt`, `responseMessage`, `chatHistory`) and `hasAttachments`. Feedback can contain personal information, including comments, prompts, responses and details about the submitter, and only feedback the submitter agreed to share with the data agent's creators is returned. Missing or unavailable feedback, or feedback whose link to the data agent cannot be verified, returns `404 EntityNotFound`.

## Who can call it and at what scope

The read is scoped to one data agent. The caller must have write permission on the Fabric data agent. Required delegated scopes: DataAgent.ReadWrite.All or Item.ReadWrite.All. Only user identities are supported; service principals and managed identities cannot call it.

## Limitations

This is part of a Beta release: callers must pass the `beta` query parameter exactly once set to `true` (otherwise a generic 404 is returned), it may change, and it is not recommended for production use. Feedback for Fabric data agents in Microsoft Copilot is also in Preview. Service principals and managed identities are not supported. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
