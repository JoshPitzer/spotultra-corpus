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
note: Do not reset an activity with SCD2: without an error, its next run replaces all versions of every row still in the source by the present one, also when the table was not emptied. If it has happened, INSERT OVERWRITE the table from its Delta version before that run. `copyJobEntityId` is the `id` of an activity in the copy job's definition (fabric/172). An ID that names none is accepted and resets nothing. The destination keeps its rows: Append, and any write into a warehouse table, adds every row again at the next run unless the table is emptied first.
---

# Fabric 173 — Items_ResetCopyJob

## Operation

POST `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation resets a specific CopyJob item identified by `workspaceId` and `copyJobId`. A CopyJob tracks state for its entities across runs, and this call clears that carried-over state so the affected entities are ready to run again from a clean starting point. The scope of the reset is controlled by the request body: setting `resetAllCopyJobEntities` to true resets every entity attached to the CopyJob, while supplying a `copyJobEntitiesToReset` list (each entry naming a `copyJobEntityId`) resets only the named entities.

The reset acts on the CopyJob's tracked entity/run state. It does not touch the item's display name, description, folder placement, tags, or its underlying definition — those are changed by other operations. Updating the CopyJob's definition or its item-level properties is unaffected by a reset call.

The call is synchronous: it either completes with a success status or returns an error; it is not documented as a long-running operation.

## What it returns or changes

The success response projects the observed status envelope: response.statusCode, response.reasonPhrase, response.isSuccessStatusCode and numeric response.version components when present. These fields describe the response; they do not enumerate reset entities or form a job-status contract. Unmodeled wrapper fields remain in the saved raw response. Do not repeat an applied reset to obtain additional output.

On success the operation returns 200 OK, with status-envelope fields but no entity-by-entity reset result. The tenant-side change is to the CopyJob's tracked entity state: either all entities are reset (`resetAllCopyJobEntities: true`) or only the entities listed in `copyJobEntitiesToReset` are reset. The `resetAllCopyJobEntities` and `copyJobEntitiesToReset` fields are the only parameters, and together they determine whether the reset is total or partial.

## Who can call it and at what scope

This operation is caller-scoped to the single workspace containing the target CopyJob — it does not act tenant-wide. The caller must hold the *contributor* workspace role for that workspace. It requires the `CopyJob.ReadWrite.All` or `Item.ReadWrite.All` delegated scope. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how many seconds to wait before retrying. No pagination applies, since this is not a list operation. No preview/beta status or plan-tier restriction is stated for this operation.
