---
plane: Fabric
spotultra_id: "400"
operation_id: TableShortcuts_DeleteShortcut
capability: kql/table-shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 400 — TableShortcuts_DeleteShortcut

## Operation

DELETE `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one table shortcut from a KQL database, identified by its exact name. Once deleted, the KQL database no longer has that reference into the shortcut's target data source (ADLS Gen2, Amazon S3, Azure Blob Storage, Google Cloud Storage, OneLake, or an S3-compatible endpoint); the underlying data at the target location itself is not touched, only the shortcut entity on the database is removed.

## What it returns or changes

A successful call returns a 200 OK with no response body. The tenant-state change is the removal of the named table shortcut from the specified KQL database — after deletion, that shortcut no longer appears when listing the database's shortcuts and can no longer be queried or fetched by name.

## Who can call it and at what scope

Effects are scoped to the specific KQL database identified in the request, not tenant-wide: the caller must have read and write permissions on that KQL database. The required delegated scopes are KQLDatabase.ReadWrite.All and OneLake.ReadWrite.All, or Item.ReadWrite.All and OneLake.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. Deleting a shortcut name that doesn't exist on the database fails with the `TableShortcutNotFound` error code. None else stated.
