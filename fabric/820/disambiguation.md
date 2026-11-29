---
plane: Fabric
spotultra_id: "820"
operation_id: Feedback_Search_Feedback_(beta)
capability: agents/data-agent/search-feedback
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/search?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 820 — Feedback_Search_Feedback_(beta)

## Commonly confused with

### Fabric 769 — Feedback_Get_Feedback_(beta)

fabric/769 returns one full record, including chat history, by ID; this operation searches and returns summaries.

Choose Fabric 769 when: you already have the feedback ID.

### Fabric 770 — Feedback_Download_Attachments_(beta)

fabric/770 downloads the attachment files of one record; this operation finds records.

Choose Fabric 770 when: you need the files attached to a known record.
