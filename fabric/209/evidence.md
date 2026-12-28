---
plane: Fabric
spotultra_id: "209"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/pipeline-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 209 — BackgroundJobs_ScheduleExecute

## Spec source

`tools/sources/authoring/data-factory/actions/pipeline-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "209"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/pipeline-schedules.json` (spec record)

"Create a new execute schedule for a data pipeline. A data pipeline can create maximum 20 schedulers." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules"]["post"].summary`)
Required Delegated Scopes: (DataPipeline.Execute.All or Item.Execute.All) and (DataPipeline.ReadWrite.All or Item.ReadWrite.All). (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/schedule-execute

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID; `dataPipelineId` (path, required, uuid) — the data pipeline ID.
Request body (`CreateDataPipelineExecuteScheduleRequest`): `enabled` (required, boolean) — whether the schedule is enabled; `configuration` (required, one of Cron/Daily/Weekly/Monthly schedule config) — the time/weekdays of the schedule.
Response 201 Created returns a `DataPipelineExecuteSchedule` object (`id`, `enabled`, `createdDateTime`, `configuration`, `owner`) and a `Location` header pointing at the new schedule's URL.
Error responses: 429 Too Many Requests (rate limit, with `Retry-After` header); other codes include InsufficientPrivileges, ItemNotFound, and ScheduleExceedsLimit (the number of created schedules for the item exceeds the limit).

Note: the raw spec's own `description` field for this operation is boilerplate copy-pasted from the analogous dataflow operation — it referred to "a dataflow," `dataflowId`, `Dataflow.Execute.All`/`Dataflow.ReadWrite.All` scopes, claimed no service-principal/managed-identity support, and carried a Preview-release note, none of which match this operation's actual path (`/dataPipelines/{dataPipelineId}/...`) or its own live documentation page (which is GA, carries no Preview note, and is not present on any of this file's other four operations' spec descriptions either). The content here uses the correct data-pipeline-scoped documentation instead; sibling id 212 (`BackgroundJobs_UpdateExecuteSchedule`) independently confirms the correct `(DataPipeline.Execute.All or Item.Execute.All) and (DataPipeline.ReadWrite.All or Item.ReadWrite.All)` scope shape for this same schedule family.

## Operation note

The facts of the note are recorded in the evidence card of Fabric 372.
