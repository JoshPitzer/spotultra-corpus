---
plane: Fabric
spotultra_id: "716"
operation_id: Items_GetPlanDefinition
capability: plans/plans/get-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 716 — Items_GetPlanDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/plans/{planId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the definition of a plan: its underlying content, encoded as definition
parts. This is a non-mutating POST read — it changes no tenant state — and supports long-running
operations.

## What it returns or changes

On synchronous success (200) the response body is a `PlanDefinitionResponse` carrying the
definition's parts. On an accepted asynchronous request (202) the response carries tracking
headers instead.

## Who can call it and at what scope

The request is scoped to one workspace and one plan within it. Both user identities and service
principal or managed identities are supported.

## Limitations

The caller must have read permission on the plan. The service enforces a rate limit; when
exceeded, it returns HTTP 429 with a `Retry-After` header.
