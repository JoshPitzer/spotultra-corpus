---
plane: Fabric
spotultra_id: "285"
operation_id: Items_ListEventstreams
capability: eventstream/eventstream/list
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 285 — Items_ListEventstreams

## Spec source

`tools/sources/authoring/eventstream/actions/eventstream.json` — the operation located by `"x-spotultra-spotultra-id": "285"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/eventstream.json` (spec record)

"Returns a list of eventstreams from the specified workspace. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/eventstreams"]["get"].description`)
"## Permissions — The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["get"].description`)
"## Required Delegated Scopes — Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/items/list-eventstreams

Supported Microsoft Entra identities: user, service principal and managed identity.
`recursive` (default true): when true, the listing covers the folder together with every nested folder; when false, it covers only the items directly in the folder.
If `rootFolderId` is omitted, the root folder defaults to the workspace itself; supplying a folder ID restricts the results to items beneath that folder.
`continuationToken` fetches the following page of results.
A 200 OK response carries an `Eventstreams` object with `value` (`Eventstream[]`), `continuationToken` and `continuationUri`.
429 Too Many Requests signals that the service rate limit was hit; the response includes a `Retry-After` header.
Other status codes include the common error code `InvalidItemType`, for an item type that is not valid.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
