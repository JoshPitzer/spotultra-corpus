---
plane: Fabric
spotultra_id: "370"
operation_id: JobScheduler_RunOnDemandItemJob
capability: fabric-jobs/item-jobs/run
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 370 — JobScheduler_RunOnDemandItemJob

## Spec source

`tools/sources/authoring/fabric-jobs/actions/item-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "370"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/item-jobs.json` (spec record)

Run on-demand item job instance. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances"]["post"].summary`)
Note: the URL for this API has been updated to include the job type as part of the path, replacing the previous use of a query parameter. For backward compatibility, invocations using the query parameter are still supported. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances"]["post"].description`)
Required Delegated Scopes: for item APIs, use these scope types — Generic scope: Item.Execute.All; Specific scope: *itemType*.Execute.All (for example: Notebook.Execute.All). (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances"]["post"].description`)
Request body (`RunOnDemandItemJobRequest`): `executionData` (object, "The execution data for an on-demand job. This is fixed static data, defined by the specific item job type." (`definitions["platform.RunOnDemandItemJobRequest"].properties.executionData.description`)), `parameters` (array of `Parameter`, "per-run, user-defined inputs that tailor this invocation. ... If the API returns an error with errorCode `FeatureNotAvailable` and errorMessage `Parameter is not allowed for this item type or this item job type`, the `parameters` property is not supported for the specified item type or item job type." (`definitions["platform.RunOnDemandItemJobRequest"].properties.parameters.description`)).
Responses: 202 Accepted — "Request accepted, job execution is in progress." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances"]["post"].responses["202"].description`), with headers `Location` (string, "The URL to the job instance resource." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances"]["post"].responses["202"].description`)) and `Retry-After` (integer, "The number of seconds the client should wait before polling the job status for the first time. Clients must use this value to determine when to check the job status and should wait at least this many seconds before the first status poll." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances"]["post"].responses["202"].description`)); 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes use common error codes `InsufficientPrivileges` — the caller does not have sufficient permissions to run job instance; `InvalidJobType` — the requested job type is invalid; `TooManyRequestsForJobs` — the caller requests too many on-demand job requests; `ItemNotFound` — requested item ID not found.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/run-on-demand-item-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances`.
URI parameters: `itemId` (path, uuid, required), `jobType` (path, string, required — "Job type"), `workspaceId` (path, uuid, required).
`Parameter` fields: `name` (string, unique, max 256 chars), `type` (`ItemJobParameterType`: VariableReference, Integer, Number, Text, Boolean, DateTime, Guid, Automatic), `value` (object).
Sample requests cover a call with no body (the body is optional), a call with `executionData` (an optional object), and calls with `parameters` (an optional array whose entries each carry the required members `name` (string), `type` (string, an `ItemJobParameterType` value) and `value` (object)).

## Service behaviour

The spec copy types the value of a job parameter as an object. On 2026-12-24 (UTC), in a development tenant, jobs of a user data function whose parameters were sent as plain values, texts with the type `Text` and a whole number with `Integer`, completed and used them. The contract therefore takes a plain value. Other parameter types were not tried.

How a run takes its parameters depends on the job type. On 2026-12-25 (UTC), in a development tenant:

- `RunNotebook`, a notebook on Spark and one in plain Python: the `parameters` list was accepted and the notebook kept its default. `executionData` with `parameters` as an object of `{value, type}` per name, the type `string`, reached the notebook. Other types were not tried.
- `Pipeline`: the `parameters` list was refused with 403 `FeatureNotAvailable`, and no run started. `executionData` with `parameters` as an object of plain values reached the pipeline.
- `Execute` of a user data function takes the list, as above.
- `ExecuteOperations`, the job type that the job list shows for runs of a digital twin builder flow started in the portal, was refused with 400 `InvalidJobType`, and no run started. No source documents a value for such a flow.
- A dataflow, on 2026-12-28 (UTC): `Execute` and `Refresh` ran it, and both runs were listed as `Refresh`. `ApplyChanges` applied its changes, and that run was listed as `Publish`. `Publish` was refused with 400 `InvalidJobType`.
- A Spark job definition, on 2026-12-28 (UTC): `sparkjob` ran it, and `SparkJob` too, listed as `sparkjob`. `DefaultJob` was refused with 400 `InvalidJobType`.

On 2026-12-28 (UTC), in a development tenant, the runs of a copy job were listed by Fabric 367 as `CopyJob` and by Fabric 761 as `execute`.

## Operation note

What the note says about a pipeline is recorded in the evidence card of Fabric 928, and what it says about a notebook in the evidence of item definition 28 and the card of Fabric 514. What it says about a notebook in SQL was seen for runs started with Fabric 515 and for runs of a schedule, not with this operation. What the note says about the driver log is recorded in the evidence cards of Fabric 929, 930 and 931.
