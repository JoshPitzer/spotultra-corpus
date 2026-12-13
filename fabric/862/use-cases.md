---
plane: Fabric
spotultra_id: "862"
operation_id: OneLakeDataAccessSecurity_GetPrincipalAccessRecords
capability: user-access/item-data-access-roles/get-principal-access-records
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/principalDataAccessRecords
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 862 — OneLakeDataAccessSecurity_GetPrincipalAccessRecords

## 1. Troubleshooting a missing table

A workspace member asks why an analyst cannot query a table. The admin calls fabric/862 with the analyst's object ID and `rootPath` `Tables` with `expandTables` true, finds a `Deny` entry for the table, and traces it to a role listed with fabric/354.

## 2. Checking one's own access

A contributor calls fabric/862 with no `principalId` and `rootPath` `Files` to see which folders of a lakehouse they can read before building a pipeline on them.

## 3. Watching for access changes

A compliance job stores the `ETag` from fabric/862 for a sensitive group and calls it again each day with that ETag in `If-None-Match`; the call succeeds only when the computed access state has changed, and such a change is recorded for review.
