---
plane: Fabric
spotultra_id: "674"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-databuildtooljob-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 674 — BackgroundJobs_GetExecuteJobInstance

## Operation

GET `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the details of one specific execute job run for a DataBuildToolJob item, identified by the workspace ID, the DataBuildToolJob item ID, and the job instance ID. It is the job instance resource that Microsoft documents for the `Location` header of a DataBuildToolJob execute run started on demand, so it is a read that tells the caller whether that run is still going, has finished, or has failed.

The response can include a `Retry-After` header suggesting how long to wait before checking the job instance's status again.

## What it returns or changes

The response is one item job instance object carrying `id`, `itemId`, `jobType`, `invokeType`, `status`, `rootActivityId`, `startTimeUtc`, `endTimeUtc`, and `failureReason` when the run failed. `failureReason` is a nullable container: a successful run returns it as JSON null.

## Who can call it and at what scope

Results are scoped to the specific DataBuildToolJob item the caller has access to. Supported identities are user, service principal, and managed identity. The required delegated scopes for this exact read are unresolved: no located first-party Microsoft source states them.

## Limitations

DataBuildToolJob is a Preview item type. Common errors: `InsufficientPrivileges` — the caller lacks sufficient permissions to access the item; `ItemNotFound` — the requested item ID was not found. A 429 response includes a `Retry-After` header.
