---
plane: Fabric
spotultra_id: "369"
operation_id: JobScheduler_CancelItemJobInstance
capability: fabric-jobs/item-jobs/cancel-instance
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 369 — JobScheduler_CancelItemJobInstance

## Spec source

`tools/sources/authoring/fabric-jobs/actions/item-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "369"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/item-jobs.json` (spec record)

Cancel an item's job instance. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel"]["post"].summary`)
Required Delegated Scopes: for item APIs, use these scope types — Generic scope: Item.Execute.All; Specific scope: *itemType*.Execute.All (for example: Notebook.Execute.All). (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel"]["post"].description`)
Responses: 202 Accepted — "Request accepted, canceling a job is in progress." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel"]["post"].responses["202"].description`), with headers `Location` (string) and `Retry-After` (integer); 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes use common error codes `InsufficientPrivileges` — the caller does not have sufficient permissions to cancel job instance; `ItemNotFound` — requested item id not found; `JobAlreadyCompleted` — requested cancellation can not be processed as job instance run has completed.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/cancel-item-job-instance

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel`.
URI parameters: `itemId` (path, uuid, required), `jobInstanceId` (path, uuid, required), `workspaceId` (path, uuid, required).
`POST .../jobs/instances/{jobInstanceId}/cancel` returns status 202 with a `Location` header pointing to the job instance resource and a `Retry-After` header.

## Cancellation outcome

The cancellation endpoint accepts the request asynchronously. A live cancellation and an independent read through `fabric/368` both reported `Cancelled` for the same job instance. This confirms success for the cancellation request (`fabric/369`) and an unsuccessful run for the original start request (`fabric/370`).

On 2026-12-28 (UTC), in a development tenant, four runs of notebooks were cancelled, two on Spark while `InProgress` and two in plain Python while `NotStarted`. All four stopped after 34 to 99 seconds, where a full run takes 20 minutes. Three of them, both on Spark among them, ended as `Completed` and one as `Cancelled`. In all four sessions, read through `fabric/516`, `cancellationReason` was `User cancelled the Spark session`, while `state` was `Succeeded`. Sessions on Spark that nobody cancelled have a reason too: `System stopped the Spark session upon completion of the notebook run` after a completed run, and `System cancelled the Spark session due to statement execution failures` after a failed one. `Completed` therefore does not tell whether a cancellation succeeded, and the contract names it in `ended_values`: the job has ended, and the state says neither success nor failure.

## A finished job instance

On 2026-12-27, in a development tenant, cancelling a completed dbt job instance was refused with 400 `JobAlreadyCompleted`.

## A cancelled copy job

On 2026-12-28 (UTC), in a development tenant, a copy job into two new lakehouse tables was cancelled while it ran. The run ended as `Cancelled`. Both tables existed without rows, and each folder held two data files that no table version referred to. A table that already held rows was not tested.
