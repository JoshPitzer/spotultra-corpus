---
plane: Fabric
spotultra_id: "398"
operation_id: TableShortcuts_ListShortcuts
capability: kql/table-shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 398 — TableShortcuts_ListShortcuts

## Operation

GET `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of all table shortcuts defined under a specific KQL database. A table shortcut is a reference that a KQL database uses to read table data that physically lives somewhere else — inside OneLake (a Lakehouse, another KQL database, or a Warehouse) or in an external location such as Amazon S3, Azure Data Lake Storage Gen2, Google Cloud Storage, an S3-compatible endpoint, or Azure Blob Storage — without copying that data into the database.

Given a workspace ID and a KQL database ID, the call enumerates every shortcut currently configured on that database, regardless of which of those target types each one points to. The result covers the full set of shortcuts on the database; there is no filter by target type or name.

## What it returns or changes

The response is a `TableShortcuts` object whose `value` field is an array of `TableShortcut` entries. Each entry includes the shortcut's `name`, a boolean `enableQueryAcceleration` flag indicating whether query acceleration is turned on for that shortcut, and a `target` object that pins down which one of the supported destinations the shortcut points to (ADLS Gen2, Amazon S3, Azure Blob Storage, Google Cloud Storage, OneLake, or S3 compatible), together with the connection details for that destination (such as `location`, `subpath`, `connectionId`, `itemId`, or `workspaceId`, depending on the target type). The list can be paged with the optional `continuationToken` query parameter, and the response carries `continuationToken`/`continuationUri` fields when more results remain.

## Who can call it and at what scope

Results are scoped to the caller's access on the specified KQL database, not tenant-wide: the caller must have read permissions for that particular KQL database. The required delegated scopes are KQLDatabase.Read.All or KQLDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All, together with OneLake.Read.All or OneLake.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The API supports pagination through the `continuationToken` query parameter and response field. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The `InvalidItemType` error code is returned for an invalid item type. No plan or preview restrictions are stated.
