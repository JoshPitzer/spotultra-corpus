---
plane: Fabric
spotultra_id: "820"
operation_id: Feedback_Search_Feedback_(beta)
capability: agents/data-agent/search-feedback
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/search?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 820 — Feedback_Search_Feedback_(beta)

## 1. Monthly review

A data agent owner calls fabric/820 with a date range for last month and `sortOrder` ascending, then follows `continuationUri` until all pages are read.

## 2. Triaging negative feedback

The owner filters `feedbackTypes` to `Frown`, picks records from the results, reads each with fabric/769, and downloads attachments with fabric/770 where `hasAttachments` is true.

## 3. Finding a specific report

Support has a user's complaint; the owner searches for a keyword from it with fabric/820 and reads the matching record with fabric/769.
