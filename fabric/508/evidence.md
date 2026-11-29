---
plane: Fabric
spotultra_id: "508"
operation_id: Items_ListNotebooks
capability: notebook/notebook/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 508 — Items_ListNotebooks

## Spec source

`tools/sources/authoring/notebook/actions/notebook.json` — the operation located by `"x-spotultra-spotultra-id": "508"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/notebook/actions/notebook.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/notebooks"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks"]["get"].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/notebooks"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/items/list-notebooks

Returns a list of notebooks from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`recursive`: lists items in a folder and its nested folders, or just a folder only; true lists all items in the folder and nested folders, false lists only items in the folder; default value is true.
`rootFolderId`: filters items based on a specific root folder; if not provided, the workspace is used as the root folder.
Response `Notebooks` object contains `value` (array of `Notebook`), plus `continuationToken` and `continuationUri` when more records remain.
Each `Notebook` includes `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
