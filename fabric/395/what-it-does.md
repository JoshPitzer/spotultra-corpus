---
plane: Fabric
spotultra_id: "395"
operation_id: Items_GetKQLDatabase
capability: kql/kql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 395 — Items_GetKQLDatabase

## Operation

GET `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single, already-identified KQL database within a workspace. Given the workspace ID and the KQL database's own ID, it retrieves that one item's details rather than a list of databases.

It is a straightforward, read-only lookup: the caller supplies the two path identifiers and receives back everything the platform stores about that specific database's identity and configuration.

## What it returns or changes

The response is a `KQLDatabase` object containing the database's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` block with the parent eventhouse item ID, the query service URI, the ingestion service URI, and the database type (ReadWrite or Shortcut). This is a read operation; it changes no tenant state. There are no optional parameters beyond the two required path identifiers.

## Who can call it and at what scope

The result is scoped to the single specified item: the caller must have *read* permissions for that particular KQL database, not a tenant-wide permission. The required delegated scopes are KQLDatabase.Read.All, KQLDatabase.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. The `ItemNotFound` error is returned if the requested KQL database doesn't exist or isn't visible to the caller.
