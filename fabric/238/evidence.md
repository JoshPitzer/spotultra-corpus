---
plane: Fabric
spotultra_id: "238"
operation_id: Items_DeleteDigitalTwinBuilder
capability: ontologies/digital-twin-builder/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 238 — Items_DeleteDigitalTwinBuilder

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder.json` — the operation located by `"x-spotultra-spotultra-id": "238"` on the Fabric plane. The `parameters` array lists the `workspaceId` and `digitaltwinbuilderId` path parameters and one optional query parameter, `hardDelete`; there is no `"in": "body"` parameter, so no request body is required.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder.json` (spec record)

Deletes the specified DigitalTwinBuilder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].summary`)
Digital Twin Builder item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].description`)
Permissions: the caller must have *write* permissions for the digital twin builder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].description`)
`hardDelete` — "Specifies whether to perform a hard delete. When set to true, the item is permanently deleted and cannot be recovered. When set to false or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].parameters[2].description`)
Common error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` ("This could be due to the soft deletion feature not being available" (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].responses.default.description`)), `UnsupportedItemType` ("This could be due to the soft deletion feature not supported by the requested item type" (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].responses.default.description`)), `TenantSwitchDisabled` ("This could be due to the soft deletion feature being disabled by the tenant admin" (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["delete"].responses.default.description`)), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilder/items/delete-digital-twin-builder

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}`, with an optional `hardDelete` query parameter.
Response `200 OK` indicates the request completed successfully, with no response body.
