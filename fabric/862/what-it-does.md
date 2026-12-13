---
plane: Fabric
spotultra_id: "862"
operation_id: OneLakeDataAccessSecurity_GetPrincipalAccessRecords
capability: user-access/item-data-access-roles/get-principal-access-records
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/principalDataAccessRecords
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 862 — OneLakeDataAccessSecurity_GetPrincipalAccessRecords

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/principalDataAccessRecords` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the effective OneLake data access that one principal has on one Fabric item: the paths it is permitted or denied, the actions allowed on each, and any column-level (CLS) and row-level (RLS) security constraints, worked out at query time across every data access role that applies. The principal is named by its Microsoft Entra object ID in `principalId`; without it the caller's own access is returned.

Optional query parameters narrow the result: `rootPath` limits it to `Tables` or `Files` (no wildcards, other paths are rejected), `expandTables` (only with a `Tables` root) breaks table-level grants into one entry per table, and `pageSize` asks for a page size (default 500, at most 1000; larger values are lowered). `If-Match` and `If-None-Match` headers take an ETag in quotes.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of entries, each with a `type` of `Folder`, `Table` or `ExpandedTable`, a relative `path` (such as `/Files/MyFolder` or `/Tables/MyTable`), `access` (the permitted actions, such as `Read`) and `effect` (`Permit` or `Deny`); table entries can carry column and row constraints. An `ETag` response header represents the computed access state, for change detection. Paging uses `continuationToken` and `continuationUri`.

## Who can call it and at what scope

The read is scoped to one item in one workspace. A workspace *admin* or *member* can query any principal; a *viewer* or *contributor* can query only their own access, so `principalId` must be omitted or equal their own object ID. Delegated scopes: OneLake.Read.All or OneLake.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Principal access records is in Preview. Documented errors are `ItemNotFound`, `FolderPathNotFound` (unknown `rootPath`), `InputPathInvalid` (malformed path or wildcard), `PreconditionFailed` (`If-Match` ETag does not match) and `InsufficientPermissions`. The API is paginated. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
