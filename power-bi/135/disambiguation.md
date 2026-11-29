---
plane: PowerBI
spotultra_id: "135"
operation_id: Groups_GetGroup
capability: workspaces-folders/workspaces/get
method: GET
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 135 — Groups_GetGroup

## Commonly confused with

### Fabric 113 — Workspaces_GetWorkspace

This is the same single-item get operation, but issued on the Fabric plane (`api.fabric.microsoft.com`) against a Fabric workspace rather than a Power BI group; the Fabric response is shaped around Fabric-specific properties like workspace type, domain assignment, OneLake endpoints, and the workspace's Microsoft Entra identity, instead of Power BI properties like dataflow storage ID or default dataset storage format.

Choose Fabric 113 when: the caller is working against `api.fabric.microsoft.com` and needs Fabric-specific workspace properties such as workspace type, domain assignment, OneLake endpoints, or the workspace's Microsoft Entra identity.
Choose this operation when: the caller is working against `api.powerbi.com` and needs Power BI-specific group properties such as dataflow storage ID, default dataset storage format, dedicated capacity status, or the assigned Log Analytics workspace.
