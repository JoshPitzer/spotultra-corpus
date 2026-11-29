---
plane: Fabric
spotultra_id: "491"
operation_id: Items_DeleteMountedDataFactory
capability: data-factory/mounted-data-factory/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 491 — Items_DeleteMountedDataFactory

## Spec source

`tools/sources/authoring/data-factory/actions/mounted-data-factory.json` — the operation located by `"x-spotultra-spotultra-id": "491"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/mounted-data-factory.json` (spec record)

Deletes the specified mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["delete"].summary`)
Permissions: the caller must have write permissions for the mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["delete"].description`)
Required Delegated Scopes: MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["delete"].description`)
`hardDelete`: when set to true, the item is permanently deleted and cannot be recovered; when set to false or not specified, the item is soft-deleted if the item type supports it. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mounteddatafactory/items/delete-mounted-data-factory

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}`, with an optional `hardDelete` query parameter.
Response 200 OK indicates the request completed successfully, with no response body.
Response 429 Too Many Requests indicates the rate limit was exceeded, with a `Retry-After` header.
Other status codes return common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — the soft deletion feature may not be available; `UnsupportedItemType` — soft deletion may not be supported by the requested item type; `TenantSwitchDisabled` — soft deletion may be disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in Active state.
Two documented examples: a standard delete request, and a hard delete request that sets the optional boolean `hardDelete` query parameter to true, both returning status code 200.
