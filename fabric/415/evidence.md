---
plane: Fabric
spotultra_id: "415"
operation_id: Items_GetLakehouseDefinition
capability: lakehouse/lakehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 415 — Items_GetLakehouseDefinition

## Spec source

`tools/sources/authoring/lakehouse/actions/lakehouse.json` — the operation located by `"x-spotultra-spotultra-id": "415"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/lakehouse.json` (spec record)

"Returns the specified lakehouse public definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].description`)
"When you get a lakehouse's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].description`)
"Permissions: The caller must have read and write permissions for the lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].description`)
"Required Delegated Scopes: Lakehouse.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].description`)
"Limitations: This API is blocked for a lakehouse with an encrypted sensitivity label." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].description`)
`format` query parameter: "The format of the lakehouse public definition." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].parameters[2].description`)
Common error codes: "OperationNotSupportedForItem - Operation not supported for requested item." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/items/get-lakehouse-definition

Supported Microsoft Entra identities: user, service principal and managed identity.
Responses: 200 OK on success, returning `LakehouseDefinitionResponse` (`definition`: `LakehouseDefinition` with `format` and `parts`, each part a `LakehouseDefinitionPart` with `path`, `payload`, `payloadType`); 202 Accepted when the request was taken and the definition is still being retrieved, with `Location`, `x-ms-operation-id`, `Retry-After` headers.
In the 200 response, `definition.parts` is an always-present array of parts, each an object with optional string members `path` (the part's file path within the definition), `payload` and `payloadType` (allowed value `InlineBase64`). The documented example's parts have the paths `lakehouse.metadata.json`, `shortcuts.metadata.json`, `data-access-roles.json`, `alm.settings.json` and `.platform`.
429 Too Many Requests signals that the service rate limit was hit; the response includes a `Retry-After` header.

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
