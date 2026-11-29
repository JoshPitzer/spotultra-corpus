---
plane: Fabric
spotultra_id: "210"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/pipeline-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

## Spec source

`tools/sources/authoring/data-factory/actions/pipeline-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "210"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/pipeline-schedules.json` (spec record)

"Deletes the specified execute schedule for a data pipeline." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["delete"].summary`)
Required Delegated Scopes: DataPipeline.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["delete"].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["delete"].responses["200"].description`); 429 Too Many Requests returns a `Retry-After` header; other status codes return common error codes InsufficientPrivileges ("The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["delete"].responses.default.description`)) and ItemNotFound ("Requested item ID not found" (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["delete"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/delete-execute-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}`.
URI parameters: `dataPipelineId` (path, required, uuid) — the data pipeline ID; `scheduleId` (path, required, uuid) — the data pipeline schedule ID; `workspaceId` (path, required, uuid) — the workspace ID.
Sample request deletes a schedule by its ID with no request body and returns a 200 status code with no response body.
