---
plane: Fabric
spotultra_id: "516"
operation_id: LivySessions_ListLivySessions
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 516 — LivySessions_ListLivySessions

## Operation

GET `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the Livy sessions that belong to one specific notebook item — the notebook identified by `notebookId` inside the workspace identified by `workspaceId`. A Livy session represents a Spark session or Spark batch run that was submitted against, or on behalf of, that notebook: it covers both interactive Spark sessions and Spark batch/pipeline job runs recorded for the notebook.

The result set is scoped strictly to this notebook's own Livy sessions; it is not a workspace-wide or tenant-wide listing of Spark activity. The API supports pagination, so a caller retrieving a long history of sessions steps through pages using the `continuationToken` returned with each response.

## What it returns or changes

Each entry in the returned list is a Livy session record containing: the Spark application ID, the session `state` (for example `InProgress`, `Succeeded`, `Failed`, `Cancelled`, `Not Started`, `Unknown`), the `livyId`, the job `origin` (`SubmittedJob` or `PendingJob`), attempt counters, the session/batch name, the submitting principal, the item and creator-item references, the item type and name, the job type (`SparkSession`, `SparkBatch`, `JupyterSession`, `Unknown`), submitted/start/end timestamps, queued/running/total duration, the job instance ID, high-concurrency flag, cancellation reason, capacity ID, operation name, runtime version, and the driver/executor sizing fields (driver memory and cores, executor memory and cores, number of executors, dynamic allocation settings). The only request-side control is the optional `continuationToken` used to page through results; this operation performs no changes to tenant state.

## Who can call it and at what scope

Results are scoped to the caller's access to this one notebook, not tenant-wide. The caller must have read permissions for the notebook. The required delegated scopes are Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The API supports pagination via `continuationToken`/`continuationUri`; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Documented error code `SparkCoreItemNotFound` is returned when the notebook identifier does not exist. This is the stable (non-beta) contract and offers no server-side filtering by date, submitter, or state — every session for the notebook is returned, paginated only.
