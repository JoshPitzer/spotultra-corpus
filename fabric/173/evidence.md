---
plane: Fabric
spotultra_id: "173"
operation_id: Items_ResetCopyJob
capability: data-factory/copy-job/reset
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 173 — Items_ResetCopyJob

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "173"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

Permissions: The caller must have *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob"]["post"].description`)
Required Delegated Scopes: CopyJob.ReadWrite.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/reset-copy-job

Resets the specified CopyJob. If `resetAllCopyJobEntities` is true, all entities are reset. Otherwise, only the specified entities are reset.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob`
Request Body: `copyJobEntitiesToReset` (CopyJobEntityReset[]) — a list of CopyJob entities to reset; `resetAllCopyJobEntities` (boolean) — whether to reset all CopyJob entities.
Responses: 200 OK — Request completed successfully (no body). 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error codes include OperationNotSupportedForItem (operation not supported for requested item) and CorruptedPayload (the provided payload is corrupted).
The examples show two body shapes for `POST /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob`: the boolean `resetAllCopyJobEntities` set to true with no entity list, and `resetAllCopyJobEntities` set to false plus a `copyJobEntitiesToReset` array of objects each holding a `copyJobEntityId` (uuid string), both members being optional in the contract. Both return status code 200 with no response body.
