---
plane: Fabric
spotultra_id: "770"
operation_id: Feedback_Download_Attachments_(beta)
capability: agents/data-agent/download-feedback-attachments
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}/attachments?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 770 — Feedback_Download_Attachments_(beta)

## Commonly confused with

### Fabric 769 — Feedback_Get_Feedback_(beta)

fabric/769 returns the feedback record itself, including the `hasAttachments` flag; this operation downloads the attached files.

Choose Fabric 769 when: you need the comment, prompt, response or chat history.

### Fabric 820 — Feedback_Search_Feedback_(beta)

fabric/820 searches feedback records; this operation downloads attachments of one known record.

Choose Fabric 820 when: you still need to find the feedback record ID.
