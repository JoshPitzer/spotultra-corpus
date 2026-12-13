---
plane: Fabric
spotultra_id: "633"
operation_id: Items_RefreshSqlEndpointMetadata
capability: sql/sql-endpoint/refresh-metadata
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 633 — Items_RefreshSqlEndpointMetadata

## Spec source

`tools/sources/authoring/sql/actions/sql-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "633"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-endpoint.json` (spec record)

Refreshes all tables within a SQL analytics endpoint. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata"]["post"].description`)
Permissions: the caller must have *contributor* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqlendpoint/items/refresh-sql-endpoint-metadata

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata`.
Request body (`SqlEndpointRefreshMetadataRequest`, optional): `recreateTables` (boolean, default false) — if set to true, the refresh deletes every table on the SQL analytics endpoint and then recreates each one, which helps clear inconsistencies or force a clean rebuild; `timeout` (a `Duration` made of `value` and `timeUnit`, default 15 minutes) — how long the request may run before it times out.
200 response returns a `TableSyncStatuses` object listing each table's `tableName`, `startDateTime`, `endDateTime`, `status` (`Success`, `Failure`, or `NotRun`), optional `error`, and `lastSuccessfulSyncDateTime`.
202 response indicates the refresh is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking via the long-running-operation result endpoint.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `ItemNotFound` — the requested item was not found.
The request body also takes `tables`, a list of `TableDefinition` entries (`schema`, 1 to 128 characters, and `tableNames`, at least one name of 1 to 128 characters), which limits the refresh to the named tables; every table is refreshed when it is left out or empty, and one request may name at most 25 tables.

### https://github.com/MicrosoftDocs/fabric-docs/blob/45a1d367a113bbcee940c128979b5936cf35fb19/docs/data-engineering/sql-analytics-endpoint-metadata-sync.md

Under Manual refresh: "To refresh specific table, use `tables` parameter of the API."

Under Upgrade metadata sync: "To refresh a specific table, consider using the `tables` parameter in the request body to refresh individual tables."

The page is cited at this later commit (2026-11-19) because the commit NOTICE pins for the Fabric documentation predates both sentences.

## Upstream change

The spec copy was brought to `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+syncArchitectureVersion]`

## Live verification

Called on 2026-12-13 on the SQL analytics endpoint of a new lakehouse without schemas, holding four Delta tables, in a scratch Fabric workspace, with a user token:

- With an empty body, the refresh answered `200` at once and listed all four tables, each `Success`.
- With `tables` naming two of them under `dbo`, it answered `200` and listed only those two, so Fabric accepts the member and applies it.
- With `tables` naming one existing table and one that does not exist, it answered `200`: the missing table came back as a `Failure` entry with the error code `DeltaTableNotFound` and without `lastSuccessfulSyncDateTime` and `syncArchitectureVersion`, which the spec requires (`definitions["sqlEndpoint.TableSyncStatus"].required`). Its `error` also carried a `source` member the spec does not list.
- With `recreateTables` and `tables` naming one table, it answered `200` and listed only that table.
- With `tables` an empty list, it refreshed every table. An entry with an empty `tableNames` answered `400` `InvalidInput`, and an entry naming 26 tables answered `400` `BadRequest` saying the number of table names must not exceed 25.

The upstream spec does not list `tables`, although the spec copy already held its `sqlEndpoint.TableDefinition`. The spec copy now adds `tables` to `sqlEndpoint.SqlEndpointRefreshMetadataRequest`, with at most 25 entries and at most 25 names in an entry, and no longer requires `lastSuccessfulSyncDateTime` and `syncArchitectureVersion` in `sqlEndpoint.TableSyncStatus`; the contract follows. The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
