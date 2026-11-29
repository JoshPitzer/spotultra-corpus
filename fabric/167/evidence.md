---
plane: Fabric
spotultra_id: "167"
operation_id: Items_ListCopyJobs
capability: data-factory/copy-job/list
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 167 — Items_ListCopyJobs

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "167"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

"Returns a list of CopyJobs from the specified workspace. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/copyJobs"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/copyJobs"]["get"].description`)

"Permissions — The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/copyJobs"]["get"].description`)

"Required Delegated Scopes — Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/copyJobs"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/list-copy-jobs

Microsoft Entra identities: user, service principal and managed identity callers are all supported.

Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.

URI parameter descriptions: `recursive` decides whether the listing descends into nested folders — `true`, the default, includes the items of the folder and of all its subfolders, while `false` limits the result to items directly in the folder; `rootFolderId` restricts the listing to one root folder and, when omitted, the workspace itself acts as the root; `continuationToken` carries the paging token for fetching the following page.

Response `CopyJobs` object contains `value` (array of `CopyJob`), `continuationToken`, and `continuationUri` (both removed from the response once there are no more records).

`CopyJob` object fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.

Responses table: a client that receives `429`, which signals that the service's rate limit has been exceeded, may send no further requests until as many seconds have elapsed as the `Retry-After` header in that response specifies; any other status may carry the common error code `InvalidItemType`, meaning the item type is not valid.

## Upstream change

The spec copy was brought to `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
