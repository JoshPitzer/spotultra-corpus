---
plane: Fabric
spotultra_id: "169"
operation_id: Items_DeleteCopyJob
capability: data-factory/copy-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 169 — Items_DeleteCopyJob

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "169"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

"Deletes the specified CopyJob." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["delete"].summary`)
"Permissions: The caller must have *write* permissions for the copy job." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["delete"].description`)
"Required Delegated Scopes: CopyJob.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["delete"].description`)
429: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["delete"].responses["429"].description`)
URI parameters: `copyJobId` (path, required, uuid) — "The CopyJob ID." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["delete"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["delete"].parameters[0].description`); `hardDelete` (query, optional, boolean) — "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/delete-copy-job

Supported Microsoft Entra identities: users, service principals and managed identities.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}`, with optional parameters: `DELETE .../copyJobs/{copyJobId}?hardDelete={hardDelete}`.
Responses: `200 OK` once the request completes. `429 Too Many Requests` with a `Retry-After` header. Other status codes carry common error codes: `ItemNotFound` (no item matches the request); `InsufficientWorkspaceRole` (the user's workspace role is insufficient); `FeatureNotAvailable` (possibly because soft deletion is unavailable); `UnsupportedItemType` (possibly because the requested item type does not support soft deletion); `TenantSwitchDisabled` (possibly because a tenant admin has turned soft deletion off); `InvalidTargetItemStateForSoftDeletion` (the item's state does not allow soft deletion); `InvalidParentItemStateForSoftDeletion` (the item's parent is not in the `Active` state).
Examples confirm two request shapes for `DELETE /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}`: a plain delete (soft delete) and a delete that sets the optional boolean `hardDelete` query parameter to true, both returning status code 200.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a copy job deleted without `hardDelete` was listed by Fabric 725 with the time its retention ends, three days later. It was recovered with Fabric 729 under the same ID, and its definition was the same as before. A copy job deleted permanently was not listed.
