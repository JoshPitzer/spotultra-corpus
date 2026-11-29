---
plane: Fabric
spotultra_id: "105"
operation_id: Workspaces_ListWorkspaces
capability: tenant-inventory-audit/admin-workspaces/list
method: GET
path: /v1/admin/workspaces
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 105 — Workspaces_ListWorkspaces

## Commonly confused with

### Fabric 109 — Workspaces_ListGitConnections

This operation lists Git repository connections discovered across workspaces, not the workspaces themselves.

Choose Fabric 109 when: the goal is to discover which workspaces are connected to a Git repository and what that connection looks like.
Choose this operation when: the goal is a tenant-wide inventory of workspaces themselves, regardless of Git connectivity.

### Fabric 112 — Workspaces_GetWorkspace

This operation retrieves one specific workspace by id rather than listing all workspaces tenant-wide.

Choose Fabric 112 when: the workspace id is already known and only that one workspace's properties are needed.
Choose this operation when: the workspace id isn't known yet, or the goal is a tenant-wide inventory rather than a single workspace.

### Fabric 574 — Workspaces_RestoreWorkspace

This operation restores one deleted workspace rather than listing workspaces.

Choose Fabric 574 when: a specific deleted workspace has already been identified and needs to be brought back.
Choose this operation when: the goal is to find workspaces — including which ones are deleted — not to restore any of them.

### Fabric 106 — Workspaces_ListWorkspaces (caller-scoped variant)

This is the caller-scoped Fabric core listing at `/v1/workspaces`: it returns only the workspaces the calling principal itself can access, filterable by the caller's own role in each workspace, and states no Fabric-administrator permission requirement.

Choose Fabric 106 when: the goal is simply the list of workspaces the calling identity can access, with no administrator role required.
Choose this operation when: the goal is a tenant-wide inventory of every workspace in the tenant, run as a Fabric administrator.

### PowerBI 132 — Groups_GetGroups

This is the caller-scoped Power BI plane listing at `/v1.0/myorg/groups`: it returns only the workspaces ("groups") the calling user has access to, on the Power BI REST API surface rather than the Fabric admin surface, and states no Fabric-administrator permission requirement.

Choose PowerBI 132 when: the integration is built against the Power BI REST API surface and needs only the caller's own accessible workspaces.
Choose this operation when: the integration needs a tenant-wide inventory of every Fabric workspace, run as a Fabric administrator.
