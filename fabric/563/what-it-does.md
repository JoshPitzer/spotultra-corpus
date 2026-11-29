---
plane: Fabric
spotultra_id: "563"
operation_id: Items_UpdateReflex
capability: reflexes/reflex/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 563 — Items_UpdateReflex

## Operation

PATCH `/v1/workspaces/{workspaceId}/reflexes/{reflexId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic properties of one specific, already-existing Reflex item, identified by its `reflexId` within a given `workspaceId`. The request body accepts only two fields — `displayName` and `description` — so this operation is limited to renaming or re-describing a Reflex item. It does not touch the item's internal definition (its data sources, rules, and actions).

## What it returns or changes

This is a write operation: it changes the `displayName` and/or `description` stored on the target Reflex item. The response is the updated `Reflex` object, reflecting the new values alongside the item's unchanged `type`, `workspaceId`, `id`, and `sensitivityLabel`.

## Who can call it and at what scope

The effect is scoped to the single named Reflex item: the caller must have *read and write* permissions on that specific reflex. The required delegated scopes are Reflex.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header. Other documented error codes: `ItemNotFound` and `InvalidRequest`. The request body only accepts `displayName` and `description`; no other property, including the item's definition, can be changed through this operation.
