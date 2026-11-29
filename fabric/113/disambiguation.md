---
plane: Fabric
spotultra_id: "113"
operation_id: Workspaces_GetWorkspace
capability: workspaces-folders/workspaces/get
method: GET
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 113 — Workspaces_GetWorkspace

## Commonly confused with

### PowerBI 135 — Groups_GetGroup

This is the same single-item get operation, but issued on the Power BI plane (`api.powerbi.com`) against a "group" (Power BI's workspace object) rather than on the Fabric plane against a Fabric workspace; the Power BI response is shaped around Power BI dataset and capacity properties (dataflow storage ID, dataset storage format, read-only flag) instead of Fabric properties like domain assignment, workspace type, or OneLake endpoints.

Choose PowerBI 135 when: the caller is working against `api.powerbi.com` and needs Power BI-specific group properties such as dataflow storage ID, default dataset storage format, or read-only status.
Choose this operation when: the caller is working against `api.fabric.microsoft.com` and needs Fabric-specific workspace properties such as workspace type, domain assignment, OneLake endpoints, or the workspace's Microsoft Entra identity.
