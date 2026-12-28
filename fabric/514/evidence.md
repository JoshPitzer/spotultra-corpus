---
plane: Fabric
spotultra_id: "514"
operation_id: BackgroundJobs_Get_Notebook_Job_Instance_(beta)
capability: fabric-jobs/background-jobs/get-notebook-instance
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "514"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Get one notebook's job instance." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"]["get"].description`)
Required Delegated Scopes: "Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"]["get"].description`)
URI parameters: `jobInstanceId` (path, required, uuid) — "The job instance ID." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"]["get"].parameters[2].description`); `notebookId` (path, required, uuid) — "The notebook ID." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"]["get"].parameters[0].description`); `beta` (query, required, boolean) — "This required parameter must be set to `true` to access this API, which is currently in beta." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"]["get"].parameters[3].description`)
`properties.exitValue`: "User defined exit value in notebook." (`definitions["notebook.NotebookJobInstanceProperties"].properties.exitValue.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/notebook-public-api.md

Lists this operation under Job scheduler actions for notebooks as "Get Item Job Instance — Get notebook run status and retrieve the exit value returned by the run."
"Notebook runs executed via the Job Scheduler API can return an exit value that you can use for conditional orchestration. The exit value appears in the `exitValue` field of the Get Item Job Instance response payload."
"A notebook can set its exit value by calling `mssparkutils.notebook.exit(\"your-value\")` before the run completes. The exit value is a string and can encode any outcome signal—for example, `\"success\"`, `\"no_rows_processed\"`, or a JSON-serialized result."
"External orchestrators, Fabric pipelines, and other automation tools can call Get Item Job Instance after the run completes to read the exit value and branch on outcomes." Describes the pattern: submit a Run on demand Item Job, poll Get Item Job Instance until `status` is `Completed` (or `Failed`), then read `exitValue` to determine the next step.
"Service principal authentication is supported for both the Items REST API (notebook CRUD operations) and the Job Scheduler API (execution, monitoring, and cancellation). This enables secure unattended automation and CI/CD scenarios. Add the service principal to the workspace with an appropriate role (Admin, Member, or Contributor) to manage and execute notebooks."

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/background-jobs/get-notebook-job-instance(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta={beta}`
Responses: `200 OK` returns a `NotebookJobInstance` plus a `Retry-After` header (integer) giving the seconds to wait before checking the job instance status again; `429 Too Many Requests` returns an `ErrorResponse` once the service rate limit has been exceeded, with a `Retry-After` header giving, in seconds, how long to hold off further requests; other status codes return an `ErrorResponse` with a common error code, `InsufficientPrivileges` (the caller lacks the permissions needed to access the item) or `ItemNotFound` (no item matches the requested ID).
`NotebookJobInstance` fields: `id` (job instance ID), `itemId` (item ID), `jobType` (job type), `invokeType` (Scheduled or Manual), `status` (NotStarted, InProgress, Completed, Failed, Cancelled, Deduped), `rootActivityId`, `startTimeUtc`, `endTimeUtc`, `failureReason` (ErrorResponse when the job failed), `properties` (NotebookJobInstanceProperties, one of DataWarehouseNotebookJobInstanceProperties, JupyterNotebookJobInstanceProperties, or SparkNotebookJobInstanceProperties, discriminated by `compute`).
`compute` values: `Spark`, `Jupyter` and `DataWarehouse`, naming the Spark, Jupyter and Data Warehouse compute types respectively.
Sample responses show `properties.computeDetails` carrying compute-specific monitoring information: for a Data Warehouse notebook job, `primaryWarehouse` and a `monitoringInfo.executionSnapshotUrl`; for a Jupyter notebook job, an `activityId` (the Jupyter session ID) and `monitoringInfo.executionSnapshotUrl`; for a Spark notebook job, `highConcurrencyModeStatus`, `livyId`, and `monitoringInfo` including `activityDetails` (Livy session details such as `capacityId`, `runtimeVersion`, `operationName`, `submittedDateTime`, `startDateTime`, `endDateTime`), `sparkUiUrl`, `sparkJobDetailsUrl`, and `driverLogUrl`.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[failureReason.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+failureReason.parameters]`

## Operation note

What the note says about the driver log is recorded in the evidence card of Fabric 929.
