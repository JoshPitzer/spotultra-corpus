---
plane: Fabric
spotultra_id: "106"
operation_id: Workspaces_ListWorkspaces
capability: workspaces-folders/workspaces/list
method: GET
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 106 — Workspaces_ListWorkspaces

## Commonly confused with

### PowerBI 132 — Groups_GetGroups

This is the same caller-scoped list of workspaces the caller can access, but issued on the Power BI plane (`api.powerbi.com`) instead of the Fabric plane.

Choose PowerBI 132 when: the integration is built against the Power BI REST API surface (`api.powerbi.com`) and needs the caller's accessible workspaces returned as Power BI "groups."
Choose this operation when: the integration is built against the Fabric REST API surface (`api.fabric.microsoft.com`) and needs the caller's accessible Fabric workspaces.

### Fabric 105 — Workspaces_ListWorkspaces

This operation lists every workspace in the entire tenant, run as a Fabric administrator, not just the workspaces the caller personally can access.

Choose Fabric 105 when: the goal is a tenant-wide inventory of all workspaces for administration or audit purposes, and the caller has Fabric administrator rights.
Choose this operation when: the goal is simply the list of workspaces the calling identity itself can access, with no administrator role required.

### PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

This is an org-wide admin scan that returns workspace ids only, optionally filtered to those modified since a given time, rather than a caller-scoped full listing of workspace details.

Choose PowerBI 62 when: the need is to periodically detect which workspaces across the whole organization have changed since a prior check, using only workspace ids as a change signal, and the caller is a Fabric administrator or service principal with tenant-level scope.
Choose this operation when: the need is a full, detailed list of the workspaces the caller can access, not just a set of changed ids across the tenant.
