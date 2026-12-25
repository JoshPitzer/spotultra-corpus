---
plane: Fabric
spotultra_id: "393"
operation_id: Items_CreateKQLDatabase
capability: kql/kql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 393 — Items_CreateKQLDatabase

## Operation

POST `/v1/workspaces/{workspaceId}/kqlDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new KQL database item inside a specified workspace. It provisions either a ReadWrite database, which allows both reading and writing data, or a Shortcut database, which is an embedded reference giving read-only access to a source database hosted in an Eventhouse or an Azure Data Explorer cluster, possibly in a different tenant. The new database is always created against a parent eventhouse item in the target workspace.

The database can be created empty, or with an initial schema and content supplied through a definition made of parts (for example a database properties file and a KQL script defining tables). Creating a KQL database can take time to provision, so this operation supports long-running operation tracking rather than always completing synchronously. To create a KQL database, the target workspace must be on a supported Fabric capacity.

## What it returns or changes

On synchronous success the operation returns the newly created `KQLDatabase` item, including its assigned `id`, `displayName`, `description`, `workspaceId`, and `sensitivityLabel`. When provisioning takes longer, the response instead indicates the request was accepted and is in progress, with a `Location` header and an `x-ms-operation-id` header that can be used to track and later retrieve the operation's outcome.

The request body needs `displayName` and exactly one of `creationPayload` and `definition`, which name the parent eventhouse; `description`, `folderId` and `sensitivityLabelSettings` are optional. They shape the created database — for example, `folderId` places the new database in a specific folder instead of the workspace root, and choosing a Shortcut `creationPayload` instead of ReadWrite changes the database from one that holds its own data to one that mirrors a source database elsewhere.

## Who can call it and at what scope

This operation is scoped to the workspace given in the request: the caller must hold at least a *contributor* workspace role on that workspace, not a tenant-wide permission. The required delegated scopes are KQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The target workspace must be on a supported Fabric capacity, or the creation fails. Creation can be a long-running operation, tracked via the `Location` and `x-ms-operation-id` response headers with a `Retry-After` interval. A 429 response includes its own `Retry-After` header. Common error conditions include an invalid item type, a display name already in use within the workspace, a corrupted payload, and exceeding the workspace's item limit.
