---
plane: Fabric
spotultra_id: "399"
operation_id: TableShortcuts_CreateShortcut
capability: kql/table-shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 399 — TableShortcuts_CreateShortcut

## Operation

POST `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new table shortcut under a KQL database, so the database can read table data that physically lives elsewhere without copying it in. The caller supplies a shortcut name, whether query acceleration should be enabled for it, and a target that points to exactly one of six supported destinations: OneLake (another Lakehouse, KQL database, or Warehouse item), Amazon S3, ADLS Gen2, Google Cloud Storage, an S3-compatible endpoint, or Azure Blob Storage. Each non-OneLake target type requires a `connectionId` referencing a previously created cloud connection; OneLake targets instead reference the target item and workspace directly.

This API supports long-running operations: creation may complete immediately or may be accepted and continue asynchronously, in which case the caller tracks completion using the returned operation ID.

## What it returns or changes

On synchronous success (201 Created), the response is the created `TableShortcut`, echoing its `name`, `enableQueryAcceleration` flag, and resolved `target` (including the specific target type and its connection details). On asynchronous acceptance (202 Accepted), no shortcut body is returned immediately; instead the response includes a `Location` header pointing to the operation status, a `Retry-After` header, and an `x-ms-operation-id` header for tracking. In both cases, the effect on tenant state is the addition of one new table shortcut entity under the specified KQL database.

## Who can call it and at what scope

Effects are scoped to the specific KQL database identified in the request, not tenant-wide: the caller must have read and write permissions on that KQL database. The required delegated scopes are KQLDatabase.ReadWrite.All and OneLake.ReadWrite.All, or Item.ReadWrite.All and OneLake.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Shortcut names cannot contain the characters `? : / \ " ] [ + # %`. Creation may run as a long-running operation, requiring the caller to poll or wait using the `Location`/`Retry-After`/`x-ms-operation-id` response headers. A 429 response includes a `Retry-After` header. Creating a shortcut whose name already exists on the database fails with `FailureToReserveTableShortcutName`; a caller without sufficient rights on the database fails with `Unauthorized`.
