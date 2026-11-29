---
plane: Fabric
spotultra_id: "769"
operation_id: Feedback_Get_Feedback_(beta)
capability: agents/data-agent/get-feedback
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 769 — Feedback_Get_Feedback_(beta)

## Commonly confused with

### Fabric 820 — Feedback_Search_Feedback_(beta)

fabric/820 searches and pages through feedback summaries; this operation returns one full record, including chat history, by ID.

Choose Fabric 820 when: you need to find feedback rather than read one record.

### Fabric 770 — Feedback_Download_Attachments_(beta)

fabric/770 downloads the attachment files of a feedback record as a ZIP; this operation returns the record itself.

Choose Fabric 770 when: you need the attached files.
