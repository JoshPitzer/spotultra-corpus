---
plane: Fabric
spotultra_id: "278"
operation_id: Items_ListEventhouses
capability: eventhouse/eventhouse/list
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 278 — Items_ListEventhouses

## Spec source

`tools/sources/authoring/eventhouse/actions/eventhouse.json` — the operation located by `"x-spotultra-spotultra-id": "278"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventhouse/actions/eventhouse.json` (spec record)

Returns a list of eventhouses from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["get"].summary`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/list-eventhouses

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventhouses`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.
The `recursive` parameter lists items in a folder and its nested folders when true (the default), or only the given folder when false.
The `rootFolderId` parameter filters items to a specific root folder; if not provided, the workspace is used as the root folder.
The `continuationToken` parameter retrieves the next page of results.
200 OK returns an `Eventhouses` object whose `value` array holds each `Eventhouse`, plus `continuationToken`/`continuationUri` for paging.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Common error code: InvalidItemType - Invalid item type.

## Upstream change

The spec copy was brought to `eventhouse/swagger.json` paths["/workspaces/{workspaceId}/eventhouses"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
