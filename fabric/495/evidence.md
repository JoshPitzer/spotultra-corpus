---
plane: Fabric
spotultra_id: "495"
operation_id: Items_UpdateMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 495 — Items_UpdateMountedDataFactoryDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/mounted-data-factory.json` — the operation located by `"x-spotultra-spotultra-id": "495"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/mounted-data-factory.json` (spec record)

Updating the MountedDataFactory's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition"]["post"].description`)
Permissions: the caller must have read and write permissions for the mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mounteddatafactory/items/update-mounted-data-factory-definition

Overrides the definition for the specified mounted data factory. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition`, with an optional `updateMetadata` query parameter.
`updateMetadata`: when set to true and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body: `definition` (required) — a `MountedDataFactoryDefinition` object.
Response 200 OK indicates the request completed successfully with no response body. Response 202 Accepted indicates the update is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation.
Response 429 Too Many Requests indicates the rate limit was exceeded, with a `Retry-After` header.
Other status codes return common error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/mounted-data-factory-definition

Describes the definition structure supplied to this operation.
Definition parts: `mountedDataFactory-content.json` (required) — describes the content of the payload, containing `dataFactoryResourceId`, the resource ID for the Azure Data Factory to mount (built from `subscriptionId`, `resourceGroup`, and `factoryName`); `.platform` (optional) — describes common details of the item.

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `definition.format` `MountedDataFactoryV1`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the update succeeded.

An update with the resource ID of another factory was refused with 400 `UnknownError`, and the stored ID stayed. The same ID was accepted. All these IDs named factories that do not exist.
