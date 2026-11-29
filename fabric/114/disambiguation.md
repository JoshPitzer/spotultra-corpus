---
plane: Fabric
spotultra_id: "114"
operation_id: Workspaces_UpdateWorkspace
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 114 — Workspaces_UpdateWorkspace

## Commonly confused with

### PowerBI 136 — Groups_UpdateGroup

The same rename/re-describe update, but issued on the Power BI plane (`api.powerbi.com`, path `/v1.0/myorg/groups/{groupId}`) rather than the Fabric plane; the Power BI version updates the workspace's name and, for Premium capacities, its default dataset storage format, but does not accept a description field.

Choose PowerBI 136 when: the workspace is being addressed through the Power BI REST API surface (as a "group"), or the change needed is the default dataset storage format rather than a description.
Choose this operation when: the workspace is being addressed through the Fabric REST API surface, or the change needed includes updating the workspace description.
