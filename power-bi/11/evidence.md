---
plane: PowerBI
spotultra_id: "11"
operation_id: Capacities_UnassignWorkspacesFromCapacity
capability: capacities/workspace-assignment/unassign
method: POST
path: /v1.0/myorg/admin/capacities/UnassignWorkspaces
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 11 — Capacities_UnassignWorkspacesFromCapacity

## Spec source

`tools/sources/authoring/capacities/actions/workspace-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "11"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/workspace-assignment.json` (spec record)

"Unassigns the specified workspaces from capacity." (`paths["/v1.0/myorg/admin/capacities/UnassignWorkspaces"]["post"].summary`)
"Permissions: The user must be a Fabric administrator." (`paths["/v1.0/myorg/admin/capacities/UnassignWorkspaces"]["post"].description`)
"Required Scope: Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/capacities/UnassignWorkspaces"]["post"].description`)
"Limitations: Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/capacities/UnassignWorkspaces"]["post"].description`)
Request body: `workspacesToUnassign` (required, string[]) — "The workspaces to migrate to a shared capacity." (`definitions["UnassignWorkspacesCapacityRequest"].properties.workspacesToUnassign.description`)
Definition `UnassignWorkspacesCapacityRequest`: "A request for migrating workspaces to a shared capacity as tenant admin." (`definitions["UnassignWorkspacesCapacityRequest"].description`)

"Assigns the specified workspaces to the specified Premium capacity." (`paths["/v1.0/myorg/admin/capacities/AssignWorkspaces"]["post"].summary`)
"Permissions: The user must be a Fabric administrator." (`paths["/v1.0/myorg/admin/capacities/UnassignWorkspaces"]["post"].description`)
"Required Scope: Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/capacities/UnassignWorkspaces"]["post"].description`)
"Limitations: Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/capacities/UnassignWorkspaces"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/capacities-unassign-workspaces-from-capacity

Request: `POST https://api.powerbi.com/v1.0/myorg/admin/capacities/UnassignWorkspaces`
Response: `200 OK`, no response body documented.

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/capacities-assign-workspaces-to-capacity

Consulted to describe the sibling operation (id 10) accurately in disambiguation.md.
