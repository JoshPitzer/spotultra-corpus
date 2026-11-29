---
plane: Fabric
spotultra_id: "452"
operation_id: Items_GetMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 452 — Items_GetMirroredCatalogDefinition

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "452"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-catalog.json` (spec record)

Returns the specified MirroredCatalog public definition. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition"]["post"].summary`)
Note: MirroredCatalog item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the mirrored catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredcatalog/items/get-mirrored-catalog-definition

When getting a MirroredCatalog's public definition, the sensitivity label is not part of the definition.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition`, with an optional `format` query parameter for the definition's format.
Although the HTTP verb is POST, the operation reads and returns the existing definition; it does not create, delete, or modify the item or its definition.
Responses: 200 OK returns a `MirroredCatalogDefinitionResponse` containing a `definition` (`MirroredCatalogDefinition` with `parts`); 202 Accepted (with `Location`, `x-ms-operation-id`, `Retry-After` headers) means retrieval is in progress.
The documented response returns `definition.parts` (each part a `path`, an encoded `payload` and a `payloadType`): a `MirroredCatalogDefinition.json` part decodes to the catalog definition naming a source type, `connectionId`, `scope`, and `mountedTables`, and a `.platform` part carries the item's display name and description metadata.
429 response returns a `Retry-After` header.
Common error: `OperationNotSupportedForItem` — operation not supported for the requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
