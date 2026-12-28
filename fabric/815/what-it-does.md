---
plane: Fabric
spotultra_id: "815"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: data-factory/copy-job/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: The run's record (fabric/762) has no row counts: count the rows at the destination. For some failures it says only that an inner activity failed; fabric/928 does not give that activity's error either.
---

# Fabric 815 — BackgroundJobs_RunOnDemandExecute

## Operation

POST `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Starts an on-demand run of a copy job right away instead of waiting for a schedule. The call takes no request body and runs the copy job as it is currently configured.

## What it returns or changes

The call starts a new run and creates a job instance. It is long-running: it returns 202 with a `Location` header (the URL of the new job instance) and a `Retry-After` header giving the seconds to wait before the first status check. The run is then followed with fabric/762 or fabric/368, as selected by the returned Location, until its status is `Completed` or `Deduped` (succeeded) or `Failed` or `Cancelled` (did not succeed); `NotStarted` and `InProgress` mean it is still running.

## Who can call it and at what scope

The effect is scoped to one copy job in one workspace. The caller must have a member or higher workspace role. Required delegated scope: CopyJob.Execute.All or Item.Execute.All. Both user identities and service principals or managed identities are supported.

## Limitations

A 202 response can be accepted even when tracking later stops with location_invalid. Treat that as an unresolved tracking outcome, not proof that the job failed. Reconcile an identifiable run through the item job history (fabric/367) before considering another execution. Do not guess a Location correction or repeat an accepted run when its state is uncertain.

The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. Documented errors include `InsufficientPrivileges`, `InvalidJobType`, `TooManyRequestsForJobs` (too many on-demand job requests) and `ItemNotFound`.

## Tracking routes

The returned Location must match either the typed CopyJob job-instance read or the generic item-job read, with the same workspace and CopyJob item. Poll that exact instance; do not substitute the latest history entry or resend the accepted job. Missing or unmatched Location still requires reconciliation rather than an invented job match.
