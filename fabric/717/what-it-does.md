---
plane: Fabric
spotultra_id: "717"
operation_id: Items_UpdatePlanDefinition
capability: plans/plans/update-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 717 — Items_UpdatePlanDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/plans/{planId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the definition of an existing plan with new content. It supports
long-running operations for larger definitions.

## What it returns or changes

On synchronous success (200) the response carries no body. On an accepted asynchronous request
(202) the response carries `Location`, `x-ms-operation-id`, and `Retry-After` tracking headers.

## Who can call it and at what scope

The request is scoped to one workspace and one plan within it; the caller must have
contributor-level or higher permission. Both user identities and service principal or managed
identities are supported.

## Limitations

This replaces the entire definition; it does not merge or patch individual parts. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
