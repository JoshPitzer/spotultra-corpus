---
plane: Fabric
spotultra_id: "183"
operation_id: Items_ListDataAgents
capability: agents/data-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 183 — Items_ListDataAgents

## Use this when

- You want to see every DataAgent that exists in a specific workspace.
- You need to check whether a workspace already has a DataAgent before deciding to create a new one.
- You want to find a DataAgent's item ID or folder location so you can look at, change, or remove it later.
- You need to review which DataAgents in a workspace have been published, based on whether a published description is present.
- You're auditing a workspace's folder structure and want to know which DataAgents live in a particular subfolder rather than the whole workspace.
- You're building a paged inventory of DataAgents across a large workspace and need to page through the full set using a continuation token.
