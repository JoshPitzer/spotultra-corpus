---
plane: PowerBI
spotultra_id: "11"
operation_id: Capacities_UnassignWorkspacesFromCapacity
capability: capacities/workspace-assignment/unassign
method: POST
path: /v1.0/myorg/admin/capacities/UnassignWorkspaces
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 11 — Capacities_UnassignWorkspacesFromCapacity

## Operation

POST `/v1.0/myorg/admin/capacities/UnassignWorkspaces` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation moves one or more workspaces off whatever Premium capacity they are currently assigned to and reverts them to shared (default) capacity. The caller submits a list of workspace IDs in the `workspacesToUnassign` field of the request body, and every workspace named in that list is migrated off its dedicated capacity in a single call.

It is the reverse of assigning workspaces to a capacity: rather than placing workspaces onto a named Premium capacity, it removes that placement and returns the workspaces to the tenant's default, shared allocation.

## What it returns or changes

The request changes tenant state: each workspace ID listed in `workspacesToUnassign` is unassigned from its current Premium capacity and reverted to shared capacity. The operation returns a `200 OK` response with no response body — there is no payload describing the resulting workspace or capacity state.

## Who can call it and at what scope

Effects are tenant-wide, not limited to workspaces the caller owns or is a member of: the caller must be a Fabric administrator, and the change applies capacity assignment across the tenant's workspaces as directed by the request body, not just the caller's own workspaces. The required delegated scope is `Tenant.Read.All` or `Tenant.ReadWrite.All`.

## Limitations

Maximum 200 requests per hour, per the spec and the Microsoft documentation.
