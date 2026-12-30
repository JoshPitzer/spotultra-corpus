---
plane: Fabric
spotultra_id: "517"
operation_id: LivySessions_GetLivySession
capability: notebook/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: The error of a failed Spark session is not in this reply: read its driver log with fabric/929. A plain Python session has no log.
---

# Fabric 517 — LivySessions_GetLivySession

## Operation

GET `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific Livy session belonging to one specific notebook — the session identified by `livyId`, on the notebook identified by `notebookId`, in the workspace identified by `workspaceId`. It is a single-record lookup: the caller must already know which session's ID it wants, rather than browsing the notebook's session history.

The record returned describes a Spark session or Spark batch/pipeline run that was submitted against, or on behalf of, this notebook. Scope is limited strictly to this one notebook's own Livy sessions — the lookup only succeeds for a `livyId` that belongs to this notebook.

## What it returns or changes

The response is a single Livy session record containing the Spark application ID, the session `state` (for example `InProgress`, `Succeeded`, `Failed`, `Cancelled`, `Not Started`, `Unknown`), the `livyId`, the job `origin` (`SubmittedJob` or `PendingJob`), attempt counters, the session/batch name, the submitting principal, the item and creator-item references, the item type and name, the job type (`SparkSession`, `SparkBatch`, `JupyterSession`, `Unknown`), submitted/start/end timestamps, queued/running/total duration, the job instance ID, high-concurrency flag, cancellation reason, capacity ID, operation name, runtime version, and the driver/executor sizing fields (driver memory and cores, executor memory and cores, number of executors, dynamic allocation settings). This operation takes no parameters besides the three path identifiers and performs no changes to tenant state.

## Who can call it and at what scope

The result is scoped to one named session on one named notebook, not tenant-wide or workspace-wide. The caller must have read permissions for the notebook. The required delegated scopes are Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The documented error code `SparkCoreSessionNotFound` is returned when the given Livy identifier does not exist. This operation has no query parameters and does not support pagination — it returns exactly one session record per call.
