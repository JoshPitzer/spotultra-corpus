---
plane: Fabric
spotultra_id: "914"
operation_id: ComputeSettings_ResizeCompute
capability: sql/sql-database/resize-compute
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute/resize
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 914 — ComputeSettings_ResizeCompute

## Operation

POST `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute/resize` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Changes the maximum vCore ceiling of a Fabric SQL database to a supported target. The body's `maxVCores` must be one of the values in `supportedMaxVCores` from fabric/882.

Asking for the same target again has the same effect. The call always runs asynchronously, even when the target is already fully in effect.

## What it returns or changes

The call always returns 202 with `Location`, `x-ms-operation-id` and `Retry-After` headers while the work is in progress, to be followed with fabric/91 and, for the result, fabric/92. When it completes, fabric/882 shows the new `maxVCores`. Documented errors are `UnsupportedMaxVCores` (not an allowed target), `StorageExceedsTargetMaxVCores` (the database's storage is more than the target supports), `ItemNotFound` and `ComputeResizeInProgress` (a resize to a different target is already running).

## Who can call it and at what scope

The change is scoped to one SQL database in one workspace. The caller needs read and write item permissions on the database. Delegated scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

SQL database compute resizing is in Preview. Only one resize target can be in progress at a time. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
