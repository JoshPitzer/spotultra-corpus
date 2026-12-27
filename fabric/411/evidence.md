---
plane: Fabric
spotultra_id: "411"
operation_id: Items_CreateLakehouse
capability: lakehouse/lakehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 411 — Items_CreateLakehouse

## Spec source

`tools/sources/authoring/lakehouse/actions/lakehouse.json` — the operation located by `"x-spotultra-spotultra-id": "411"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/lakehouse.json` (spec record)

"Creates a lakehouse in the specified workspace. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/lakehouses"]["post"].description`)
"To create lakehouse with a public definition, refer to Lakehouse definition article." (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["post"].description`)
"Permissions: The caller must have a contributor workspace role." (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["post"].description`)
"Required Delegated Scopes: Lakehouse.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["post"].description`)
Request body (`CreateLakehouseRequest`): `displayName` (required, "must follow naming rules according to item type" (`definitions["lakehouse.CreateLakehouseRequest"].properties.displayName.description`)), `description` ("Maximum length is 256 characters" (`definitions["lakehouse.CreateLakehouseRequest"].properties.description.description`)), `folderId` ("If not specified or null, the lakehouse is created with the workspace as its folder" (`definitions["lakehouse.CreateLakehouseRequest"].properties.folderId.description`)), `creationPayload` (`LakehouseCreationPayload`, marked Preview: "Lakehouse item payload. This property is currently required due to the schema enabled lakehouse being in preview" (`definitions["lakehouse.LakehouseCreationPayload"].description`); `enableSchemas` — "Create a schema enabled lakehouse when set to true. Only 'true' is allowed" (`definitions["lakehouse.LakehouseCreationPayload"].properties.enableSchemas.description`)), `definition` (`LakehouseDefinition`), `sensitivityLabelSettings` (`labelId`, `sensitivityLabelApplyStrategy` — "The default value is ApplyOrFail" (`definitions["common.SensitivityLabelApplyStrategy"].description`)).
Common error codes: "InvalidItemType - Item type is invalid; ItemDisplayNameAlreadyInUse - Item display name is already used; CorruptedPayload - The provided payload is corrupted; WorkspaceItemsLimitExceeded - Workspace item limit exceeded." (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/items/create-lakehouse

Supported Microsoft Entra identities: user, service principal and managed identity.
Responses: 201 Created on successful creation, returning a `Lakehouse`; 202 Accepted when the request was taken and the lakehouse is still being provisioned, with `Location`, `x-ms-operation-id`, `Retry-After` headers.
429 Too Many Requests signals that the service rate limit was hit; the response includes a `Retry-After` header.

### https://learn.microsoft.com/en-sg/fabric/data-engineering/create-lakehouse

Derived request constraint (retrieved 2026-08-25): a Lakehouse item name
begins with an ASCII letter, contains only ASCII letters, digits, or
underscores after the first character, and is at most 123 characters.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, a create with a definition and a creation payload that enabled schemas was refused with 400 `RequestWithDefinitionAndCreationPayloadNotSupported`.
