---
plane: Fabric
spotultra_id: "236"
operation_id: Items_ListDigitalTwinBuilders
capability: ontologies/digital-twin-builder/list
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 236 — Items_ListDigitalTwinBuilders

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder.json` — the operation located by `"x-spotultra-spotultra-id": "236"` on the Fabric plane. The spec's `parameters` array for this operation lists only the `workspaceId` path parameter and three optional query parameters (`recursive`, `rootFolderId`, `continuationToken`) — there is no `"in": "body"` parameter, so this operation does not require a request body. The spec marks the operation `x-ms-pageable` with `nextLinkName: continuationUri`, and the response schema `digitalTwinBuilder.DigitalTwinBuilders` includes `continuationToken` and `continuationUri` fields.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder.json` (spec record)

Returns a list of DigitalTwinBuilders from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].summary`)
Digital Twin Builder item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].description`)
`recursive` — "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].parameters[1].description`)
`rootFolderId` — "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].parameters[2].description`)
`continuationToken` — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilder/items/list-digital-twin-builders

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitaltwinbuilders`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
Response `200 OK` returns a `DigitalTwinBuilders` object containing a `value` array of `DigitalTwinBuilder` items, plus `continuationToken` and `continuationUri` for paging.
Each `DigitalTwinBuilder` item in `value` has `type` (string, always present) and optional members including `id`, `displayName`, `description`, `workspaceId` and `sensitivityLabel.id` (strings).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `digitalTwinBuilder/swagger.json` paths["/workspaces/{workspaceId}/digitaltwinbuilders"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
