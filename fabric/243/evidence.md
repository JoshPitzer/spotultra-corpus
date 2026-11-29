---
plane: Fabric
spotultra_id: "243"
operation_id: Items_ListEnvironments
capability: spark/environment/list
method: GET
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 243 — Items_ListEnvironments

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "243"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/environments"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments"]["get"].description`)
`recursive`: Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true. (`paths["/v1/workspaces/{workspaceId}/environments"]["get"].parameters[1].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/environments"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/list-environments

Returns a list of environments from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`rootFolderId`: allows filtering items based on a specific root folder; if not provided, the workspace is used as the root folder.
Response `Environments` object contains `value` (array of `Environment`), `continuationToken`, and `continuationUri`.
Each `Environment` includes `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (containing `publishDetails` with `state`, `targetVersion`, `startTime`, `endTime`, `componentPublishInfo`).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
