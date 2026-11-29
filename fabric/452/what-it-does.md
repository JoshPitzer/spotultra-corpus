---
plane: Fabric
spotultra_id: "452"
operation_id: Items_GetMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 452 — Items_GetMirroredCatalogDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full public definition of one specific Mirrored Catalog item, identified by its ID, within a specified workspace. The definition is the underlying configuration that drives what the catalog mirrors: the source type (for example, `DremioIcebergCatalog`), the source `connectionId`, the mirrored `scope` (namespace hierarchy), and the specific `mountedTables` pulled in from that scope. This is a read operation — although the HTTP verb is POST, the call retrieves the item's current definition and does not create, delete, or change anything about the item.

Because assembling a definition can take time, the operation supports long-running operations: it can return the definition immediately, or return an in-progress status that must be polled to completion.

## What it returns or changes

The response is a `MirroredCatalogDefinitionResponse` containing a `definition` object (`MirroredCatalogDefinition`) with a `format` and a `parts` array. Each part carries a `path`, a base64-encoded `payload`, and a `payloadType`. Decoded, a typical definition part names the source connection type and ID, the mirrored namespace scope, and the list of mounted tables (each with a fully qualified source scope and table name); a `.platform` part carries the item's display name and description metadata used for source control. The sensitivity label is explicitly not part of this definition. An optional `format` query parameter selects the definition's format. No tenant state changes — a 200 response returns the definition directly, and a 202 response means the retrieval is still in progress and must be tracked via the `Location`, `x-ms-operation-id`, and `Retry-After` headers.

## Who can call it and at what scope

The result is scoped to the single Mirrored Catalog item named by `mirroredCatalogId` inside the workspace named by `workspaceId`. The caller must have *read and write* permissions for that specific mirrored catalog. Required delegated scope is `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The MirroredCatalog item type is currently in Preview. A 429 response includes a `Retry-After` header. The documented common error is `OperationNotSupportedForItem`.
