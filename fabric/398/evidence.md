---
plane: Fabric
spotultra_id: "398"
operation_id: TableShortcuts_ListShortcuts
capability: kql/table-shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 398 — TableShortcuts_ListShortcuts

## Spec source

`tools/sources/authoring/kql/actions/table-shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "398"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/table-shortcuts.json` (spec record)

Returns a list of all table shortcuts under a database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts"]["get"].summary`)
Permissions: the caller must have *read* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/table-shortcuts/list-shortcuts

Required Delegated Scopes, all of the below are required: KQLDatabase.Read.All or KQLDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All; and OneLake.Read.All or OneLake.ReadWrite.All.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts`, with an optional `continuationToken` query parameter to retrieve the next page of results.
Response (`TableShortcuts`) contains a `value` array of `TableShortcut` objects, plus `continuationToken` and `continuationUri` for pagination.
Every `TableShortcut` carries `name`, `enableQueryAcceleration` (boolean) and `target`, an object that points at exactly one supported destination: Amazon S3, S3 compatible, Azure Blob Storage, ADLS Gen2, Google Cloud Storage or OneLake.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — Invalid item type.
The sample `200 OK` response lists `TableShortcut` entries with different `target` types side by side in one `value` array, confirming the list spans all shortcuts regardless of target type.
