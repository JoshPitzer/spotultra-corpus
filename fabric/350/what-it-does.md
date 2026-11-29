---
plane: Fabric
spotultra_id: "350"
operation_id: Items_GetItem
capability: fabric-items/item/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 350 — Items_GetItem

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific item, identified by its ID, within a workspace. It works across the range of item types this API supports — Lakehouses, Notebooks, semantic models, and more — returning the common item properties shared by all of them. Type-specific properties beyond the common set are available from the get API for that specific item type rather than from this general operation.

## What it returns or changes

The response is a single `Item` object: its ID, display name, description, type, workspace ID, folder ID, any applied tags, and sensitivity label. Requesting the optional `include=DefaultIdentity` option adds the item's default identity — the user, service principal, or managed identity currently associated with it — to the response.

## Who can call it and at what scope

The result is scoped to the single named item within its workspace, not to the workspace or tenant as a whole. The caller must have *read* permissions for that specific item. The required delegated scope is the generic `Item.Read.All` or `Item.ReadWrite.All`, or a type-specific equivalent such as `Notebook.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

None stated beyond the standard service rate limit, which returns a `Retry-After` header on `429` responses.
