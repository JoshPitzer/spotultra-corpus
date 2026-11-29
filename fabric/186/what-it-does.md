---
plane: Fabric
spotultra_id: "186"
operation_id: Items_GetDataAgent
capability: agents/data-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 186 — Items_GetDataAgent

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current properties of one specific DataAgent, identified by its workspace ID and item ID. Unlike a list call, it targets exactly one already-known item and returns its full detail record rather than a page of summary entries.

## What it returns or changes

This is a read: nothing changes. The response is the `DataAgent` object itself, carrying the item ID, display name, description, item type, workspace ID, folder ID, any applied tags, the item's default identity, its sensitivity label, and DataAgent-specific properties — notably `publishedDescription`, the description shown when the agent appears in other experiences, present only once the DataAgent has been published.

There are no optional parameters beyond the path identifiers; the response reflects exactly the current state of the named DataAgent.

## Who can call it and at what scope

The caller must hold *read* permissions on the specific DataAgent being retrieved. This is caller-scoped and item-scoped: it returns detail for only the one DataAgent named in the path, not a tenant-wide or workspace-wide view. It requires the delegated scope Item.Read.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the specified DataAgent doesn't exist or the caller can't see it, the call fails with an `ItemNotFound` error. The service enforces a rate limit and returns a `Retry-After` header on 429 responses. No plan, capacity, or preview restrictions are stated for this operation.
