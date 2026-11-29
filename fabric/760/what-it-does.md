---
plane: Fabric
spotultra_id: "760"
operation_id: Discovery_ListTables
capability: mirroring/discovery/list-tables
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/tables
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 760 — Discovery_ListTables

## Operation

GET `/v1/workspaces/{workspaceId}/catalogmirroring/tables` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the tables in one namespace scope of a source catalog reached through a connection. It is used to choose individual tables when setting up partial, table-level mirroring for a MirroredCatalog item.

`scope` gives the namespace path as repeated values in root-first order; pass it empty (`scope=`) for the root namespace. `connectionId` names the connection to the source catalog.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of tables, each with `name` and `fullyQualifiedScope` (the namespace path from the scope down to the leaf schema holding the table). These two values are what a mirrored catalog definition expects for a mounted table's `tableName` and `fullyQualifiedScope`. `continuationToken` and `continuationUri` appear when more pages remain.

## Who can call it and at what scope

The call is scoped to a workspace. The caller needs at least the viewer workspace role. Delegated scopes: Workspace.Read.All, Workspace.ReadWrite.All or CatalogMirroring.Read.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. A 429 response carries a `Retry-After` header. The documented error `ItemNotFound` means the connection or scope was not found. This is the released version of the table listing; it needs no `beta` query parameter, and its spec allows an empty `scope` for the root, which the beta twin `fabric/166` refused.
