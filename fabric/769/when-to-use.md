---
plane: Fabric
spotultra_id: "769"
operation_id: Feedback_Get_Feedback_(beta)
capability: agents/data-agent/get-feedback
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 769 — Feedback_Get_Feedback_(beta)

## Use this when

- I found a feedback entry in a search and want its full chat history.
- I want to read the prompt and answer that a user flagged on my data agent.
- I want to check whether a feedback record has attachments before downloading them.
- I am reviewing negative feedback on a data agent one record at a time.
