---
plane: PowerBI
spotultra_id: "134"
operation_id: Groups_DeleteGroup
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 134 — Groups_DeleteGroup

## Commonly confused with

### Fabric 111 — Workspaces_DeleteWorkspace

This is the same delete-the-workspace operation, but issued on the Fabric plane (`api.fabric.microsoft.com`) rather than the Power BI plane, and it requires the caller to hold the admin workspace role.

Choose Fabric 111 when: the integration is built against the Fabric REST API surface (`api.fabric.microsoft.com`) and refers to the workspace by its Fabric workspace ID.
Choose this operation when: the integration is built against the Power BI REST API surface (`api.powerbi.com`) and refers to the workspace as a "group."
