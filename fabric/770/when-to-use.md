---
plane: Fabric
spotultra_id: "770"
operation_id: Feedback_Download_Attachments_(beta)
capability: agents/data-agent/download-feedback-attachments
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}/attachments?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 770 — Feedback_Download_Attachments_(beta)

## Use this when

- A feedback record shows `hasAttachments` and I want to see the screenshot.
- I need the attached files of a user report to reproduce a data agent problem.
- I want the retention notice in a specific language when attachments have expired.
- I am collecting evidence for a data agent issue from user feedback.
