---
plane: PowerBI
spotultra_id: "10"
operation_id: Capacities_AssignWorkspacesToCapacity
capability: capacities/workspace-assignment/assign
method: POST
path: /v1.0/myorg/admin/capacities/AssignWorkspaces
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 10 — Capacities_AssignWorkspacesToCapacity

## Operation

POST `/v1.0/myorg/admin/capacities/AssignWorkspaces` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation moves one or more workspaces onto a specified Premium capacity, as a tenant administrator action. The caller submits a list of capacity migration assignments, each pairing a target Premium capacity ID with the workspace IDs to move onto it.

It is an administrative bulk-assignment call: rather than assigning workspaces to capacity one at a time through workspace settings, it lets an admin migrate any set of workspaces in the tenant to a chosen Premium capacity in a single request.

## What it returns or changes

The operation changes tenant state: each listed workspace becomes assigned to the specified target Premium capacity, which determines the compute resources and Premium features available to that workspace going forward. Multiple assignments (each with its own target capacity and workspace list) can be submitted in one request. The response is a 200 OK with no documented response body.

## Who can call it and at what scope

This is a tenant-wide administrative operation, not scoped to workspaces the caller owns or is a member of. The caller must be a Fabric administrator. The required scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour.
