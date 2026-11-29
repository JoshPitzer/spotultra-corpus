---
plane: Fabric
spotultra_id: "704"
operation_id: Staging_Reset
capability: agents/data-agent/reset
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/reset
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 704 — Staging_Reset

## 1. Discarding an unwanted set of draft edits

After a round of experimental staging edits turns out not to be an improvement, an author resets
the staging environment back to match the currently published configuration, discarding the
drafts.
