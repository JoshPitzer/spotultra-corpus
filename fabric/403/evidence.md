---
plane: Fabric
spotultra_id: "403"
operation_id: Items_ListKQLQuerysets
capability: kql/kql-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 403 — Items_ListKQLQuerysets

## Spec source

`tools/sources/authoring/kql/actions/kql-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "403"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-queryset.json` (spec record)

Permissions: the caller must have a viewer workspace role. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets"]["get"].description`)
`continuationToken` — a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqlqueryset/items/list-kql-querysets

Returns a list of KQL querysets from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlQuerysets`, with optional parameters `recursive`, `rootFolderId`, `continuationToken`.
`recursive` — lists items in a folder and its nested folders, or just a folder only; true lists all items in the folder and its nested folders, false lists only items in the folder; default value is true.
`rootFolderId` — filters items based on a specific root folder; if not provided, the workspace is used as the root folder.
Response `KQLQuerysets` object contains `value` (array of `KQLQueryset`), plus `continuationToken` and `continuationUri` for the next result batch when more records remain.
`KQLQueryset` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error code `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `kqlQueryset/swagger.json` paths["/workspaces/{workspaceId}/kqlQuerysets"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
