---
plane: Fabric
spotultra_id: "351"
operation_id: Items_UpdateItem
capability: fabric-items/item/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 351 — Items_UpdateItem

## Operation

PATCH `/v1/workspaces/{workspaceId}/items/{itemId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of a specific existing item, identified by its ID, within a workspace. It changes surface-level metadata about the item — its display name and description — rather than the item's underlying content or definition. It applies across the range of item types this API supports.

## What it returns or changes

The caller supplies a new `displayName`, a new `description`, or both; each field is optional individually, but the request updates whichever fields are provided. The display name must follow the naming rules for that item's type, and the description has a maximum length of 256 characters. On success, the response returns the updated `Item` object showing the new values alongside the item's other properties (ID, type, workspace ID, folder ID, sensitivity label).

## Who can call it and at what scope

The change is scoped to the single named item within its workspace. The caller must have *read and write* permissions for that specific item. The required delegated scope is the generic `Item.ReadWrite.All` or a type-specific scope such as `Notebook.ReadWrite.All`. User identities are always supported; service principals and managed identities are supported when the specific item type supports them.

## Limitations

The item's description is capped at 256 characters, and its display name must conform to the naming rules for its item type. Some types take no space: the rename of an ontology (`fabric/531`) refuses one, while a digital twin builder (`fabric/240`) takes it. The service also enforces a rate limit, returning a `Retry-After` header on `429` responses.
