---
plane: Fabric
spotultra_id: "365"
operation_id: Items_GetItemDefinition
capability: fabric-items/item/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 365 — Items_GetItemDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full definition of a specific item — the underlying files and content that make up the item, not just its summary metadata. It's supported across the item types this API covers, and because assembling a definition can take time for larger items, it supports long-running operations: the service may return the definition directly, or accept the request and let the caller poll for the result.

## What it returns or changes

The response contains a `definition` object made up of one or more `parts`, each with a `path` (its location within the item), a `payload` (the content, inline-base64 encoded), and a `payloadType`. An optional `format` query parameter selects the definition format when an item type supports more than one. The item's sensitivity label is not included as part of the definition. If the definition isn't ready immediately, the response instead accepts the request and returns a `Location` header, an `x-ms-operation-id`, and a `Retry-After` interval for polling.

## Who can call it and at what scope

The result is scoped to the single named item, not the workspace or tenant. The caller must have *read and write* permissions for the item. The required delegated scope is the generic `Item.ReadWrite.All` or a type-specific scope such as `Notebook.ReadWrite.All`. User identities are always supported; service principals and managed identities are supported when the specific item type supports them.

## Limitations

This operation is blocked for an item carrying a protected sensitivity label, unless the caller holds the usage rights needed to remove that label. The service also enforces a rate limit, returning a `Retry-After` header on `429` responses.
