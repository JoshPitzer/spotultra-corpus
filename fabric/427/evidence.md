---
plane: Fabric
spotultra_id: "427"
operation_id: Items_UpdateLakehouseDefinition
capability: lakehouse/lakehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 427 — Items_UpdateLakehouseDefinition

## Spec source

`tools/sources/authoring/lakehouse/actions/lakehouse.json` — the operation located by `"x-spotultra-spotultra-id": "427"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/lakehouse.json` (spec record)

"Overrides the definition for the specified lakehouse. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"]["post"].description`)
"Updating the lakehouse's definition does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"]["post"].description`)
"Permissions: The caller must have read and write permissions for the lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"]["post"].description`)
"Required Delegated Scopes: Lakehouse.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"]["post"].description`)
`updateMetadata` query parameter: "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"]["post"].parameters[2].description`)
Request body: `definition` (required, `LakehouseDefinition` — "Refer to this article for more details on the structure of the Lakehouse definition" (`definitions["lakehouse.LakehouseDefinition"].description`)).
Common error codes: "OperationNotSupportedForItem - Operation not supported for requested item; CorruptedPayload - The provided payload is corrupted." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/items/update-lakehouse-definition

Supported Microsoft Entra identities: user, service principal and managed identity.
Responses: 200 OK on success, returning the updated `Lakehouse`; 202 Accepted when the request was taken and the definition update is still running, with `Location`, `x-ms-operation-id`, `Retry-After` headers.
The request body requires a `definition` object holding an optional string `format` and a required `parts` array, each part an object with optional string members `path` (the part's file path within the definition), `payload` and `payloadType` (allowed value `InlineBase64`). The documented example request's parts have the paths `lakehouse.metadata.json`, `shortcuts.metadata.json`, `data-access-roles.json`, `alm.settings.json` and `.platform`.
429 Too Many Requests signals that the service rate limit was hit; the response includes a `Retry-After` header.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
