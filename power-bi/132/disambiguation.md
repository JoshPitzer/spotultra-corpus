---
plane: PowerBI
spotultra_id: "132"
operation_id: Groups_GetGroups
capability: workspaces-folders/workspaces/list
method: GET
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 132 — Groups_GetGroups

## Commonly confused with

### Fabric 106 — Workspaces_ListWorkspaces

This is the same caller-scoped list, but issued on the Fabric plane (`api.fabric.microsoft.com`) rather than the Power BI plane.

Choose Fabric 106 when: the integration is built against the Fabric REST API surface (`api.fabric.microsoft.com`) and needs the caller's accessible workspaces returned in Fabric's workspace format.
Choose this operation when: the integration is built against the Power BI REST API surface (`api.powerbi.com`) and needs the caller's accessible workspaces returned as Power BI groups.

### Fabric 105 — Workspaces_ListWorkspaces

This operation lists every workspace in the entire tenant as a Fabric administrator, on the Fabric plane, not a caller-scoped listing and not Power BI.

Choose Fabric 105 when: the goal is a tenant-wide inventory of all workspaces for administration or audit purposes, and the caller has Fabric administrator rights.
Choose this operation when: the goal is simply the list of workspaces the calling user (or service principal profile) itself can access, with no administrator role required.

### PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

This is an org-wide admin scan that returns workspace ids only, optionally filtered to those modified since a given time, rather than a caller-scoped full listing of workspace details.

Choose PowerBI 62 when: the need is to periodically detect which workspaces across the whole organization have changed since a prior check, using only workspace ids as a change signal, and the caller is a Fabric administrator or service principal with tenant-level scope.
Choose this operation when: the need is a full, detailed list of the workspaces the caller can access, not just a set of changed ids across the tenant.
