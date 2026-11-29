---
plane: Fabric
spotultra_id: "464"
operation_id: Mirroring_GetTablesMirroringStatus
capability: mirroring/mirrored-database/get-tables-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 464 — Mirroring_GetTablesMirroringStatus

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "464"` on the Fabric plane. The `parameters` array lists the required `workspaceId` and `mirroredDatabaseId` path parameters and an optional `continuationToken` query parameter — there is no `"in": "body"` parameter, so this POST-verbed operation sends no request body. It carries `"x-ms-pageable": {"nextLinkName": "continuationUri", "itemName": "data"}` and is explicitly marked `"x-ms-fabric-sdk-long-running-operation": false`. The 200 response schema is `mirroredDatabase.TablesMirroringStatusResponse`, a paginated `data` array of per-table status objects. Consistent with the batch's is_write convention for read-only status-check POSTs, this operation is recorded `is_write: false`.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Permissions: the caller must have *read* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus"]["post"].description`)
Required Delegated Scopes: MirroredDatabase.Read.All or MirroredDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/mirroring/get-tables-mirroring-status

Get the mirroring status of the tables. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus`, with an optional `continuationToken` query parameter. No request body is documented.
Response `200 OK` returns a `TablesMirroringStatusResponse`: a `data` array of `TableMirroringStatusResponse` objects (`sourceObjectType` — Table or View; `sourceSchemaName`; `sourceTableName`; `status` — Initialized, Snapshotting, Replicating, Reseeding, Stopped, or Failed; `metrics` — `processedBytes`, `processedRows`, `lastSyncDateTime`, `lastSyncLatencyInSeconds`; and an optional table-level `error`), plus `continuationToken`/`continuationUri` for paging.
`429 Too Many Requests` returns a `Retry-After` header.
Common error code: `UnknownError` — an error occurred.

## Upstream change

The spec copy was brought to `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[data].items.members[error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[data].items.members[+error.parameters]`
