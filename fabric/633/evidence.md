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

## Upstream change

The spec copy was brought to `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+syncArchitectureVersion]`
