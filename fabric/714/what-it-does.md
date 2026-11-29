---
plane: Fabric
spotultra_id: "714"
operation_id: Items_UpdatePlan
capability: plans/plans/update-plan
method: PATCH
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 714 — Items_UpdatePlan

## Operation

PATCH `/v1/workspaces/{workspaceId}/plans/{planId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of an existing plan, such as its display name or
description.

## What it returns or changes

On success the response is the updated `Plan` object.

## Who can call it and at what scope

The request is scoped to one workspace and one plan within it; the caller must have
contributor-level or higher permission. Both user identities and service principal or managed
identities are supported.

## Limitations

This changes metadata only; it does not change the plan's definition content. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
