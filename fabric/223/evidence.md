---
plane: Fabric
spotultra_id: "223"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: dataflows/dataflow-jobs/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 223 — BackgroundJobs_RunOnDemandExecute

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "223"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-jobs.json` (spec record)

Run on-demand execute job instance. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances"]["post"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances"]["post"].description`)
The URL for this API has been updated to include the job type as part of the path, replacing the previous use of a query parameter. For backward compatibility, invocations using the query parameter are still supported. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances"]["post"].description`)
Required Delegated Scopes: Dataflow.Execute.All. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/background-jobs/run-on-demand-execute

Permissions: the caller must have a member or higher workspace role, and access to all connections used by the dataflow.
Microsoft Entra supported identities: User — Yes. Service principal and Managed identities — No.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances
Request body: `executionData` (`DataflowExecutionPayload`), which a dataflow with parameterization enabled requires and any other dataflow can leave out.
DataflowExecutionPayload fields: executeOption (ExecuteOption) — options to run the execute operation; parameters (ItemJobParameter[]) — a list of parameters to override during execution.
ExecuteOption values: SkipApplyChanges (default value, apply changes operation is skipped) and ApplyChangesIfNeeded (apply changes operation is done if needed; used when the latest changes are required for execute).
202 Accepted response: request accepted, job execution is in progress; returns a Location header with the URL to the job instance resource, and a Retry-After header with the number of seconds the client should wait before the first status poll.
429 Too Many Requests: the service rate limit was exceeded, with a Retry-After header indicating how long to wait.
Other status codes / common error codes: InsufficientPrivileges — the caller does not have sufficient permissions to run job instance; InvalidJobType — the requested job type is invalid; TooManyRequestsForJobs — the caller requests too many on-demand job requests; ItemNotFound — requested item ID not found.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a dataflow wrote the version of its definition into a table at each run. With `executeOption` left out, the run used the newest definition, 3 of 3 times. With `SkipApplyChanges` it used the one applied before the last update, 2 of 2 times. With `ApplyChangesIfNeeded` it used the newest, once.

Six runs of dataflows with a mapping data flow completed and wrote no table.

Microsoft's page on [mapping data flow transforms](https://learn.microsoft.com/fabric/data-factory/dataflow-gen2-mapping-data-flows-transforms) says that only the Dataflow activity of a pipeline runs one. It does not show the activity's JSON.

On 2026-12-28 no pipeline ran one. The activity `RefreshDataFlow` completed and wrote no table. Most forms of the activity `ExecuteDataFlow` were refused. One was accepted and started: `typeProperties` with `"dataflow": {"referenceName": "<name>"}` and nothing else in that object, `workspaceId`, `dataflowId`, `"dataflowType": "MappingDataFlow"` and `"sparkTransformName": "<name>"`. It ended as `TimedOut` after 30 minutes and again after 25, and wrote no table. Whether the form is wrong or the compute did not start is not known.

On 2026-12-28 two dataflows that take the numbers `OrderYear` and `MinimumAmount` for a run were started through the planner with 2024 and 50000, given in the form of the note, and both runs loaded the rows for these two. The planner had refused the list as one object for each of them, because the names are looked up.
