---
plane: Fabric
spotultra_id: "208"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/pipeline-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 208 — BackgroundJobs_ListExecuteSchedules

## Spec source

`tools/sources/authoring/data-factory/actions/pipeline-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "208"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/pipeline-schedules.json` (spec record)

"Returns a list of execute schedules for the specified data pipeline. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules"]["get"].description`)
Required Delegated Scopes: DataPipeline.Read.All or DataPipeline.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/list-execute-schedules

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid) identifies the workspace and `dataPipelineId` (path, required, uuid) the data pipeline; `continuationToken` (query, optional, string) fetches the following page of results.
Response 200 returns a `DataPipelineExecuteSchedules` object with `value` (array of `DataPipelineExecuteSchedule`), plus `continuationToken` and `continuationUri` for paging.
Each `DataPipelineExecuteSchedule` includes `id`, `enabled`, `createdDateTime`, `configuration` (one of Cron/Daily/Weekly/Monthly schedule config), and `owner` (the identity that created or last modified the schedule; can be a User, ServicePrincipal, ServicePrincipalProfile, Group, or EntireTenant principal).
Error responses: 429 Too Many Requests (rate limit exceeded, with `Retry-After` header); other codes include InsufficientPrivileges (caller lacks sufficient permissions to access the item) and ItemNotFound (requested item id not found).
