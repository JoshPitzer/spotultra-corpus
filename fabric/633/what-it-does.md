---
plane: Fabric
spotultra_id: "633"
operation_id: Items_RefreshSqlEndpointMetadata
capability: sql/sql-endpoint/refresh-metadata
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 633 — Items_RefreshSqlEndpointMetadata

## Operation

POST `/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation refreshes the tables within one specific SQL analytics endpoint, identified by its ID — all of them, or only the tables named in `tables` — so that the endpoint's SQL-queryable table metadata is re-synchronized with its underlying source data. It is item-scoped to the single SQL endpoint named in the path. This API supports long-running operations: the refresh may complete synchronously or be accepted for asynchronous processing depending on how long the sync takes.

Setting the optional `recreateTables` flag to `true` makes the refresh drop every table on the SQL analytics endpoint and then build each one again, which helps clear up inconsistencies or force a completely clean rebuild; it defaults to `false`, in which case tables are refreshed in place. The optional `timeout` controls how long the request waits before it times out, with a default of 15 minutes. The optional `tables` limits the refresh to named tables: each entry gives a `schema` (`dbo` for a lakehouse without schemas) and `tableNames`, one or more names of 1 to 128 characters, and a request may name at most 25 tables in all. Left out or empty, every table is refreshed. With `recreateTables`, only the named tables are dropped and recreated.

## What it returns or changes

On synchronous completion (200), the response is a `TableSyncStatuses` object listing, for each table, its `tableName`, `startDateTime`, `endDateTime`, `status` (`Success`, `Failure`, or `NotRun`), any `error` details, `lastSuccessfulSyncDateTime` and `syncArchitectureVersion`. A table named in `tables` that does not exist comes back as a `Failure` entry with the error code `DeltaTableNotFound` and without `lastSuccessfulSyncDateTime` or `syncArchitectureVersion`. On asynchronous acceptance (202), `Location`, `x-ms-operation-id`, and `Retry-After` headers are returned for polling the operation's eventual result. The tenant-state change is the re-synchronization of the SQL endpoint's table metadata with its source, and, when `recreateTables=true` is passed, the tables themselves are dropped and recreated.

## Who can call it and at what scope

The action is scoped to the single SQL endpoint identified in the path, within the workspace identified by `workspaceId`. The caller must have a *contributor* or higher workspace role. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. The common error `ItemNotFound` is returned when the requested item does not exist. Naming more than 25 tables answers `400` `BadRequest`, and an entry with an empty `tableNames` answers `400` `InvalidInput`. No other rate limits, preview flags, or plan restrictions are stated.
