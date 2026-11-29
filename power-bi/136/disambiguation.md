---
plane: PowerBI
spotultra_id: "136"
operation_id: Groups_UpdateGroup
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 136 — Groups_UpdateGroup

## Commonly confused with

### Fabric 114 — Workspaces_UpdateWorkspace

The same rename/update operation, but issued on the Fabric plane (`api.fabric.microsoft.com`, path `/v1/workspaces/{workspaceId}`) rather than the Power BI plane; the Fabric version updates the workspace's display name and description, and requires the caller to hold the admin workspace role, but has no concept of default dataset storage format.

Choose Fabric 114 when: the workspace is being addressed through the Fabric REST API surface, or the change needed is to the workspace description rather than to the default dataset storage format.
Choose this operation when: the workspace is being addressed through the Power BI REST API surface (as a "group"), or the change needed is the default dataset storage format on a Premium-capacity workspace.
