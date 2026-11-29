---
plane: Fabric
spotultra_id: "401"
operation_id: TableShortcuts_GetShortcut
capability: kql/table-shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 401 — TableShortcuts_GetShortcut

## Operation

GET `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single, specific table shortcut on a KQL database, identified by its exact name. Rather than enumerating every shortcut on the database, it targets one already-known shortcut and returns its current configuration, including which data source it points to.

## What it returns or changes

The response is a `TableShortcut` object with the shortcut's `name`, its `enableQueryAcceleration` boolean flag, and its `target`, an object that pins down which one of the supported destinations the shortcut points to (ADLS Gen2, Amazon S3, Azure Blob Storage, Google Cloud Storage, OneLake, or S3 compatible), together with the connection details for that destination such as `location`, `subpath`, `connectionId`, `itemId`, or `workspaceId`, depending on the target type.

## Who can call it and at what scope

Results are scoped to the caller's access on the specified KQL database, not tenant-wide: the caller must have read permissions on that particular KQL database. The required delegated scopes are KQLDatabase.Read.All or KQLDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All, together with OneLake.Read.All or OneLake.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. Requesting a shortcut name that doesn't exist on the database returns the `TableShortcutNotFound` error code. None else stated.
