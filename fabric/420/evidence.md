---
plane: Fabric
spotultra_id: "420"
operation_id: BackgroundJobs_RunOnDemandTableMaintenance
capability: fabric-jobs/background-jobs/run-lakehouse-table-maintenance
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "420"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Run on-demand table maintenance job instance." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances"]["post"].summary`)

"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. The URL for this API has been updated to include the job type as part of the path, replacing the previous use of a query parameter. For backward compatibility, invocations using the query parameter are still supported." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances"]["post"].description`)

"Required Delegated Scopes: Lakehouse.Execute.All or Item.Execute.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances"]["post"].description`)

URI parameters: `lakehouseId` (path, required, uuid) — "The Lakehouse item ID." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances"]["post"].parameters[0].description`)

`OptimizeSettings` fields: `vOrder` (boolean) — "The V-Order settings. True - Enabled, False - Disabled." (`definitions["lakehouse.OptimizeSettings"].properties.vOrder.description`); `zOrderBy` (string[]) — "A list of column names to Z-Order the data by. If not provided, Z-Ordering isn't applied." (`definitions["lakehouse.OptimizeSettings"].properties.zOrderBy.description`)

`VacuumSettings` field: `retentionPeriod` (string, pattern `d:hh:mm:ss`) — "Overrides the default retention period. Unreferenced files or data files associated with delta table versions older than the specified retention period are removed." (`definitions["lakehouse.VacuumSettings"].properties.retentionPeriod.description`)

`TableMaintenanceExecutionData.tableName`: "Name of the table to run maintenance on." (`definitions["lakehouse.TableMaintenanceExecutionData"].properties.tableName.description`)

`TableMaintenanceExecutionData.schemaName`: "Name of the schema under which the table is created. This property is applicable only for a schema enabled Lakehouse." (`definitions["lakehouse.TableMaintenanceExecutionData"].properties.schemaName.description`)

`TableMaintenanceExecutionData.purgeDeletionVectors`: "When true, executes REORG TABLE APPLY (PURGE) to rewrite files with deletion vectors, physically removing deleted rows." (`definitions["lakehouse.TableMaintenanceExecutionData"].properties.purgeDeletionVectors.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/lakehouse-table-maintenance.md

"Run table maintenance on Delta tables to keep them healthy over time by compacting small files, applying read optimizations, and removing obsolete files that are no longer referenced."

"You can run maintenance either as an ad hoc operation in the Fabric portal (Lakehouse table Maintenance action) or as a scheduled and orchestrated process by using notebooks, pipelines, or REST API."

"Table maintenance in Lakehouse applies only to Delta tables. Legacy Hive tables that use formats such as Parquet, ORC, AVRO, or CSV aren't supported."

"The VACUUM command removes files that are no longer referenced by the Delta log and that are older than your retention threshold. The default retention threshold is seven days."

"Using a shorter retention interval can reduce Delta time-travel history and can affect concurrent readers or writers. Fabric portal and API maintenance requests fail by default for retention intervals under seven days."

"V-Order has about a 15% impact on average write times. It can also provide up to 50% more compression."

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/background-jobs/run-on-demand-table-maintenance

Supported identities: User — Yes; Service principal and Managed identities — Yes.

"POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances"

Request body: `executionData` (required, `TableMaintenanceExecutionData`) carries the settings the table maintenance job runs with.

`TableMaintenanceExecutionData` fields: `tableName` (string, pattern-constrained, max 256 alphanumeric/underscore characters); `schemaName` (string, max 128 alphanumeric/underscore characters); `optimizeSettings` (`OptimizeSettings`) holds the job's optimization settings, and leaving it empty skips optimizing the table; `vacuumSettings` (`VacuumSettings`) holds the job's vacuum settings, and leaving it empty skips vacuuming the table; `purgeDeletionVectors` (boolean). The spec record above quotes the descriptions of `tableName`, `schemaName` and `purgeDeletionVectors`.

Responses: 202 Accepted means the request was taken and the job is running; its `Location` header (string) gives the URL of the job instance resource and its `Retry-After` header (integer) gives how many seconds the client should let pass before its first poll of the job status. 429 Too Many Requests signals that the service rate limit was hit and includes a `Retry-After` header. Other status codes carry common error codes: `MissingMinimalPermissions` when the caller lacks the permissions to run a job instance, `InvalidJobType` when the job type requested is not valid, `TooManyRequestsForJobs` when the caller floods the service with on-demand job run requests, and `ItemNotFound` when the requested item ID does not exist.

The request body is an `executionData` object with a required string `tableName` and optional `schemaName` (string), `optimizeSettings.vOrder` (boolean), `optimizeSettings.zOrderBy` (string array), `vacuumSettings.retentionPeriod` (string) and `purgeDeletionVectors` (boolean); it returns a 202 with a `Location` header pointing to the job instance resource and an integer `Retry-After` header.

## Operation note

What the note says about the driver log is recorded in the evidence card of Fabric 931.
