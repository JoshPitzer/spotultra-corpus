---
plane: Fabric
spotultra_id: "713"
operation_id: Items_GetPlan
capability: plans/plans/get-plan
method: GET
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 713 — Items_GetPlan

## Operation

GET `/v1/workspaces/{workspaceId}/plans/{planId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single plan, identified by its ID, within the
specified workspace.

## What it returns or changes

The response body is a `Plan` object: `id`, `displayName`, `description`, `type`, `workspaceId`,
`folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`.

## Who can call it and at what scope

The request is scoped to one workspace and one plan within it. Both user identities and service
principal or managed identities are supported.

## Limitations

The caller must have viewer-level or higher permission on the plan. The service enforces a rate
limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
