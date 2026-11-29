---
plane: Fabric
spotultra_id: "769"
operation_id: Feedback_Get_Feedback_(beta)
capability: agents/data-agent/get-feedback
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 769 — Feedback_Get_Feedback_(beta)

## 1. Investigating a negative rating

A data agent owner searches feedback with fabric/820 filtered on a `Frown` type, picks one record, and reads its full chat history with fabric/769.

## 2. Getting the screenshot

fabric/769 shows `hasAttachments` true, so the owner downloads the attachments with fabric/770.

## 3. Improving a topic

The chat history read with fabric/769 shows the agent misunderstood a policy question; the author updates the relevant topic with fabric/850 and publishes with fabric/703.
