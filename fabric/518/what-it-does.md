---
plane: Fabric
spotultra_id: "518"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 518 — LivySessions_List_Livy_Sessions_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the Livy sessions that belong to one specific notebook item — the notebook identified by `notebookId` inside the workspace identified by `workspaceId` — using the beta version of the listing contract, called by setting the required `beta` query parameter to `true`. A Livy session represents a Spark session or Spark batch run that was submitted against, or on behalf of, that notebook.

Unlike the stable listing contract, this beta contract additionally accepts optional server-side filters so the returned set can be narrowed to sessions matching a submitted-time window, an ended-time window, a specific submitter, or a specific session state, in addition to supporting pagination. This is a Beta release provided for evaluation and development purposes only and is not recommended for production use.

## What it returns or changes

Each entry in the returned list is a Livy session record with the same shape as the stable list operation: Spark application ID, session `state`, `livyId`, job `origin`, attempt counters, session/batch name, submitting principal, item and creator-item references, item type and name, job type, submitted/start/end timestamps, queued/running/total duration, job instance ID, high-concurrency flag, cancellation reason, capacity ID, operation name and runtime version. The memory and cores of a session are not in the list; fabric/517 returns them for one session. On the request side, this operation accepts optional `submittedDateTime`, `endDateTime`, `submitter.Id`, and `state` filters to narrow the returned sessions, plus `continuationToken` to page through results. This operation performs no changes to tenant state.

## Who can call it and at what scope

Results are scoped to the caller's access to this one notebook, not tenant-wide. The caller must have read permissions for the notebook. The required delegated scopes are Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release, provided for evaluation and development purposes only and not recommended for production use; the required `beta` query parameter must be set to `true` to use it. A 429 response includes a `Retry-After` header. The documented error code `SparkCoreItemNotFound` is returned when the notebook identifier does not exist. The response schema and item shape are identical to the stable, non-beta list operation — the only functional gain is the added optional filter parameters (`submittedDateTime`, `endDateTime`, `submitter.Id`, `state`).
