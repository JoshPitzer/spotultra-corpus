---
plane: Fabric
spotultra_id: "432"
operation_id: Items_ListMaps
capability: maps/map/list
method: GET
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 432 — Items_ListMaps

## Spec source

`tools/sources/authoring/maps/actions/map.json` — the operation located by `"x-spotultra-spotultra-id": "432"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` path parameter and three optional query parameters — `recursive`, `rootFolderId`, and `continuationToken` — and there is no `"in": "body"` parameter, so this operation takes no request body. The spec marks the operation `"x-ms-pageable"` with `nextLinkName: continuationUri`, confirming this is a paginated list operation.

## Documentation sources

### `tools/sources/authoring/maps/actions/map.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/maps"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/maps"]["get"].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/maps"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/map/items/list-maps

Returns a list of Maps from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/maps`, with optional `recursive`, `rootFolderId`, and `continuationToken` query parameters.
`recursive`: Lists items in a folder and its nested folders, or just a folder only. True lists all items in the folder and its nested folders; False lists only items in the folder. Default is true.
`rootFolderId`: filters items based on a specific root folder; if not provided, the workspace is used as the root folder.
Response `200 OK` returns a `Maps` object: a `value` array of `Map` items, plus `continuationToken`/`continuationUri` fields when more pages remain.
Each returned `Map` object carries `id`, `displayName`, `description`, `type` ("Map"), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
The 200 response's always-present `value` array holds `Map` items, each with an always-present string `type` (`Map` for this item) and optional `id`, `displayName`, `description`, `workspaceId`, and `sensitivityLabel` members.
429 response returns a `Retry-After` header.
Common error code: `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `map/swagger.json` paths["/workspaces/{workspaceId}/maps"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
