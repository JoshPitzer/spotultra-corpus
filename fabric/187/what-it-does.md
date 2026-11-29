---
plane: Fabric
spotultra_id: "187"
operation_id: Items_UpdateDataAgent
capability: agents/data-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 187 — Items_UpdateDataAgent

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the item-level properties of one specific DataAgent, identified by its workspace ID and item ID. It changes the item's display name and/or description; it does not touch the DataAgent's internal configuration (its public definition, such as data source connections or example queries) — that content is managed through the separate definition operations.

## What it returns or changes

This is a write: it changes the named DataAgent's `displayName` and/or `description` fields in tenant state. On success, the response is the updated `DataAgent` object reflecting the new values.

The two request fields are `displayName`, which must follow the naming rules for the item type, and `description`, capped at 256 characters. Neither field is required by itself, allowing a partial update of just one property.

## Who can call it and at what scope

The caller must hold *read and write* permissions on the specific DataAgent being updated. This is caller-scoped and item-scoped: it changes only the one DataAgent named in the path, not other items in the workspace or anything tenant-wide. It requires the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the specified DataAgent doesn't exist, the call fails with an `ItemNotFound` error; a malformed update request fails with `InvalidRequest`. The service enforces a rate limit and returns a `Retry-After` header on 429 responses. No plan, capacity, or preview restrictions are stated for this operation.
