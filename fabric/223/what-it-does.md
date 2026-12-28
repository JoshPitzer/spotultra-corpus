---
plane: Fabric
spotultra_id: "223"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: dataflows/dataflow-jobs/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: A mapping data flow in the dataflow is not run, although the run completes, and no form of a request that runs it is known: tell the person. To give a planner run values for parameters, answer the list member by member, in the same order: `body:executionData.parameters[].parameterName` with {"each": [{"match": {"name": "OrderYear"}}, {"match": {"name": "MinimumAmount"}}]} and `body:executionData.parameters[].value` with {"value": [2024, 50000]}.
---

# Fabric 223 — BackgroundJobs_RunOnDemandExecute

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation triggers an on-demand execute job instance for a specific dataflow, running immediately rather than on a schedule. It starts data refresh of the dataflow's queries and writes their output to the dataflow's configured destination. It does not run a mapping data flow in the dataflow.

With `executeOption` left out, pending changes are applied first and the run uses the newest definition, as with `ApplyChangesIfNeeded`. `SkipApplyChanges` runs the last applied definition and ignores any update sent since.

If the dataflow has parameterization enabled, the caller can supply a list of parameters in the request body to override specific parameter values for this run only, without altering the dataflow's saved definition.

This API is part of a Preview release and is provided for evaluation and development purposes only; it is not recommended for production use.

## What it returns or changes

The call does not return a response body. On success (202 Accepted) it returns a `Location` header pointing to the URL of the newly created job instance resource, and a `Retry-After` header stating how many seconds to wait before the first status poll of that job instance.

The request body is optional and, when supplied, is an `executionData` object of type `DataflowExecutionPayload` with two optional fields: `executeOption` (`SkipApplyChanges` or `ApplyChangesIfNeeded`) controlling whether pending changes are applied before the run, and `parameters` (a list of name/type/value entries) overriding the dataflow's parameter values for this run.

The tenant-state change is the creation and start of a new background execute job instance for the dataflow; the dataflow's output data is refreshed once the job completes.

## Who can call it and at what scope

Effects are scoped to the single dataflow named in the path, inside the workspace named in the path — not tenant-wide. The caller must hold a *member* or higher workspace role, and must have access to all connections used by the dataflow. The required delegated scope is `Dataflow.Execute.All`. Only user identities are supported; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release, provided for evaluation and development only, and is not recommended for production use. The service enforces a rate limit; exceeding it returns 429 with a `Retry-After` header. The server also returns `InvalidJobType`, `TooManyRequestsForJobs`, or `ItemNotFound` error codes under the conditions the documentation names.
