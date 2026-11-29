---
plane: Fabric
spotultra_id: "562"
operation_id: Items_GetReflex
capability: reflexes/reflex/get
method: GET
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 562 — Items_GetReflex

## Operation

GET `/v1/workspaces/{workspaceId}/reflexes/{reflexId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the basic properties of one specific Reflex item — the Fabric Activator (Data Activator) item type that connects to data, monitors conditions, and triggers actions — identified by its `reflexId` within a given `workspaceId`. It reads the item's metadata record; it does not return the item's internal definition (its data sources, rules, and actions).

## What it returns or changes

The response is a `Reflex` object containing the item's `id`, `displayName`, `description`, `type` (`Reflex`), `workspaceId`, `folderId` (if it sits in a folder), any applied `tags`, its `defaultIdentity` (if configured), and its `sensitivityLabel` (if one is applied). This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

The effect is scoped to the single named Reflex item: the caller must have at least *read* permissions on that specific reflex. The required delegated scopes are Reflex.Read.All, Reflex.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header. The only other documented error code is `ItemNotFound` — the requested item was not found.
