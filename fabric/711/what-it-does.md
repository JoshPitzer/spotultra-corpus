---
plane: Fabric
spotultra_id: "711"
operation_id: Items_DeletePlan
capability: plans/plans/delete-plan
method: DELETE
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 711 — Items_DeletePlan

## Operation

DELETE `/v1/workspaces/{workspaceId}/plans/{planId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a single plan, identified by its ID, from the specified
workspace.

## What it returns or changes

The response carries no body on success; the plan is removed from the workspace.

## Who can call it and at what scope

The request is scoped to one workspace and one plan within it. Both user identities and service
principal or managed identities are supported.

## Limitations

The caller must have contributor-level or higher permission on the plan. The service enforces a
rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
