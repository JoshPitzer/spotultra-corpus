---
plane: Fabric
spotultra_id: "770"
operation_id: Feedback_Download_Attachments_(beta)
capability: agents/data-agent/download-feedback-attachments
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}/attachments?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 770 — Feedback_Download_Attachments_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}/attachments?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Downloads the files attached to one feedback record of a Fabric data agent, such as a screenshot, as a ZIP file.

## What it returns or changes

Returns 200 with a ZIP file (`application/octet-stream`); the server chooses the file name. When the original attachments have expired, the ZIP can contain only a `README.txt` retention notice, whose language is set with `language` (a BCP 47 tag, default `en`). The caller must set `allowDownloadWithoutSensitivityLabel` to `true` on every request to acknowledge that downloaded files do not keep Microsoft sensitivity labels or protections; leaving it out or setting it to false returns `400 SensitivityLabelAcknowledgementRequired`. Attachments can contain personal information, and only feedback the submitter agreed to share is served. Missing feedback or attachment bundles, or feedback whose link to the data agent cannot be verified, return `404 EntityNotFound`.

## Who can call it and at what scope

The read is scoped to one data agent. The caller must have write permission on the Fabric data agent. Required delegated scopes: DataAgent.ReadWrite.All or Item.ReadWrite.All. Only user identities are supported; service principals and managed identities cannot call it.

## Limitations

This is part of a Beta release: callers must pass the `beta` query parameter exactly once set to `true` (otherwise a generic 404 is returned), it may change, and it is not recommended for production use. Feedback for Fabric data agents in Microsoft Copilot is also in Preview. `language` and `allowDownloadWithoutSensitivityLabel` may each appear only once and cannot be empty; numbers such as 1 or 0 are not accepted as booleans. Service principals and managed identities are not supported. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
