---
plane: PowerBI
spotultra_id: "10"
operation_id: Capacities_AssignWorkspacesToCapacity
capability: capacities/workspace-assignment/assign
method: POST
path: /v1.0/myorg/admin/capacities/AssignWorkspaces
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 10 — Capacities_AssignWorkspacesToCapacity

## Spec source

`tools/sources/authoring/capacities/actions/workspace-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "10"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/workspace-assignment.json` (spec record)

Assigns the specified workspaces to the specified Premium capacity. (`paths["/v1.0/myorg/admin/capacities/AssignWorkspaces"]["post"].summary`)
Permissions: the user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/capacities/AssignWorkspaces"]["post"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/capacities/AssignWorkspaces"]["post"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/capacities/AssignWorkspaces"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/capacities-assign-workspaces-to-capacity

Interface: `POST https://api.powerbi.com/v1.0/myorg/admin/capacities/AssignWorkspaces`.
Request body: `capacityMigrationAssignments` — an array of `CapacityMigrationAssignment`, the assignment contract for migrating workspaces to a premium capacity as tenant admin. Each `CapacityMigrationAssignment` has `targetCapacityObjectId` (string, the premium capacity ID) and `workspacesToAssign` (string array, the workspace IDs to migrate to a premium capacity).
Response: 200 OK.
