---
plane: Fabric
spotultra_id: "168"
operation_id: Items_CreateCopyJob
capability: data-factory/copy-job/create
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 168 — Items_CreateCopyJob

## Use this when

- Standing up a brand-new copy job item in a workspace so a data-movement task can be built on it.
- Creating a copy job with its display name and description, to be configured with activities afterward.
- Creating a fully configured copy job in one step by supplying its complete definition at creation time.
- Placing a new copy job into a specific folder within a workspace instead of the workspace root.
- Creating a copy job that carries a sensitivity label from the moment it's created.
- Provisioning a copy job as part of setting up a new data-movement pipeline in a workspace.
