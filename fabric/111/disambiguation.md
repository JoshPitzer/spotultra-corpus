---
plane: Fabric
spotultra_id: "111"
operation_id: Workspaces_DeleteWorkspace
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 111 — Workspaces_DeleteWorkspace

## Commonly confused with

### PowerBI 134 — Groups_DeleteGroup

This is the same delete-the-workspace operation, but issued on the Power BI plane (`api.powerbi.com`) instead of the Fabric plane.

Choose PowerBI 134 when: the integration is built against the Power BI REST API surface (`api.powerbi.com`) and refers to the workspace as a "group."
Choose this operation when: the integration is built against the Fabric REST API surface (`api.fabric.microsoft.com`) and refers to the workspace by its Fabric workspace ID.
