---
plane: Fabric
spotultra_id: "420"
operation_id: BackgroundJobs_RunOnDemandTableMaintenance
capability: fabric-jobs/background-jobs/run-lakehouse-table-maintenance
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: If the `failureReason` of a failed run (fabric/368) does not say why, its driver log may: fabric/931.
---

# Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an on-demand table maintenance job against a single Delta table inside a Lakehouse item. Table maintenance keeps Delta tables healthy over time by compacting small files, applying read optimizations, and removing files that are no longer referenced by the Delta log. It applies only to Delta tables — legacy Hive-format tables (Parquet, ORC, AVRO, CSV) aren't supported.

The caller identifies the target table by name in the request body and chooses which maintenance actions to run: table optimization (compaction, with optional V-Order sorting/encoding/compression and optional Z-Ordering by specific columns), a Delta Lake VACUUM to remove unreferenced files older than a retention period, and/or a deletion-vector purge that rewrites files carrying deletion vectors to physically remove deleted rows. Any of these can be skipped by leaving the corresponding settings object empty.

Because the request is accepted asynchronously, the call itself does not perform the maintenance work synchronously — it hands the work to a background job and returns immediately, leaving the caller to track the job's progress separately.

## What it returns or changes

On success the API accepts the request (202) and returns no response body, but supplies a `Location` header pointing to the created job instance resource and a `Retry-After` header giving the number of seconds to wait before the first status check. The tenant-state change is the table maintenance work itself: compacted/optimized Parquet files, optionally V-Ordered and Z-Ordered by the named columns, optionally with unreferenced files vacuumed past the configured retention period, and optionally with deletion-vector files purged. `schemaName` targets a specific schema when the Lakehouse is schema-enabled; `vacuumSettings.retentionPeriod` overrides the default seven-day vacuum retention window (requests using a retention interval under seven days fail by default unless a Spark environment property is separately relaxed).

## Who can call it and at what scope

Effects are scoped to the single lakehouse table named in the request; the job runs against that Lakehouse item and workspace, not tenant-wide. The caller needs one of the delegated scopes `Lakehouse.Execute.All` or `Item.Execute.All`. Both user identities and service principal/managed identity identities are supported.

## Limitations

This API is part of a Preview release and is provided for evaluation and development purposes only; it may change and is not recommended for production use. The URL now includes the job type in the path, replacing the previous query-parameter form, though the query-parameter form still works for backward compatibility. Maintenance applies only to Delta tables, not legacy Hive-format tables. The service enforces a rate limit and returns 429 with a `Retry-After` header when exceeded; other documented error conditions are insufficient permissions, an invalid job type, too many concurrent on-demand job requests, and the target item not being found.
