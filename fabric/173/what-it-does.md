---
plane: Fabric
spotultra_id: "173"
operation_id: Items_ResetCopyJob
capability: data-factory/copy-job/reset
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 173 — Items_ResetCopyJob

## Operation

POST `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation resets a specific CopyJob item identified by `workspaceId` and `copyJobId`. A CopyJob tracks state for its entities across runs, and this call clears that carried-over state so the affected entities are ready to run again from a clean starting point. The scope of the reset is controlled by the request body: setting `resetAllCopyJobEntities` to true resets every entity attached to the CopyJob, while supplying a `copyJobEntitiesToReset` list (each entry naming a `copyJobEntityId`) resets only the named entities.

The reset acts on the CopyJob's tracked entity/run state. It does not touch the item's display name, description, folder placement, tags, or its underlying definition — those are changed by other operations. Updating the CopyJob's definition or its item-level properties is unaffected by a reset call.

The call is synchronous: it either completes with a success status or returns an error; it is not documented as a long-running operation.

## What it returns or changes

On success the operation returns a 200 OK with no response body — there is no payload confirming which entities were reset, only the status code. The tenant-side change is to the CopyJob's tracked entity state: either all entities are reset (`resetAllCopyJobEntities: true`) or only the entities listed in `copyJobEntitiesToReset` are reset. The `resetAllCopyJobEntities` and `copyJobEntitiesToReset` fields are the only parameters, and together they determine whether the reset is total or partial.

## Who can call it and at what scope

This operation is caller-scoped to the single workspace containing the target CopyJob — it does not act tenant-wide. The caller must hold the *contributor* workspace role for that workspace. It requires the `CopyJob.ReadWrite.All` or `Item.ReadWrite.All` delegated scope. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how many seconds to wait before retrying. No pagination applies, since this is not a list operation. No preview/beta status or plan-tier restriction is stated for this operation.
