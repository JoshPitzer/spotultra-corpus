---
plane: Fabric
spotultra_id: "221"
operation_id: BackgroundJobs_RunOnDemandApplyChanges
capability: dataflows/dataflow-jobs/run-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts a single, on-demand "apply changes" job for a Fabric dataflow. Apply changes is a distinct job type from a full execute/refresh: it commits the dataflow's authoring-time changes (such as query edits) without necessarily running a full data refresh. The request identifies the dataflow by workspace ID and dataflow ID and triggers the job immediately, once, at the moment the request is made — there is no recurring or scheduled behavior attached to this call.

The API is part of a Preview release, evaluation and development purposes only, and is not recommended for production use. The Microsoft documentation also notes that the job type is now part of the URL path itself, replacing an older query-parameter-based way of specifying the job type; requests using the older query parameter form are still accepted for backward compatibility.

## What it returns or changes

A successful call changes tenant state by queuing and starting a new apply-changes job instance for the specified dataflow. The response does not return a job object in the body; instead, on success the server returns a 202 Accepted with two headers: `Location`, the URL of the newly created job instance resource (which a caller can poll to check job status), and `Retry-After`, the number of seconds to wait before the first status poll. There are no optional request parameters beyond the required path identifiers (workspace ID and dataflow ID) — nothing else about the job can be configured through this call.

## Who can call it and at what scope

Effects are scoped to the single dataflow identified by workspaceId and dataflowId — the call does not act tenant-wide. It requires the delegated scope Dataflow.Execute.All. Per Microsoft's documented identity support, this operation supports user identities; it does not support service principal or managed identity callers.

## Limitations

This API is in Preview and is provided for evaluation and development purposes only; it is not recommended for production use and may change based on feedback. The service enforces a rate limit: exceeding it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. Other documented error conditions include insufficient privileges to run the job instance, an invalid job type, too many on-demand job requests from the caller, and the target item not being found.
