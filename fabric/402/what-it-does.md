---
plane: Fabric
spotultra_id: "402"
operation_id: Items_UpdateKQLDatabaseDefinition
capability: kql/kql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 402 — Items_UpdateKQLDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation applies a new definition to a specific, already-identified KQL database. The definition is a set of parts: a database-properties file and a KQL script that defines tables, functions and other database objects. Fabric runs the script on the database, so nothing the script leaves out is removed: tables, functions, materialized views, mappings and rows stay. The database properties are replaced: a retention or caching period left out is reset to 365000 days.

Applying an updated definition can take time for larger databases, so this operation supports long-running operation tracking rather than always completing synchronously. When the definition includes a `.platform` file and the `updateMetadata` parameter is set to true, the item's own metadata (such as its display name) is updated from that file's contents as part of the same call.

## What it returns or changes

The request body requires a `definition` object whose `parts` array supplies each definition file by its `path`, base64-encoded `payload`, and `payloadType`. On synchronous success the response simply confirms the update completed, with no response body describing the new content. When the update takes longer, the response instead indicates the request was accepted and is in progress, with a `Location` header and an `x-ms-operation-id` header for tracking. The change made is to the KQL database's schema and properties and, if `updateMetadata` is set and a `.platform` file is included, its metadata as well.

## Who can call it and at what scope

The effect is scoped to the single specified item: the caller must have *read and write* permissions for that particular KQL database, not a tenant-wide permission. The required delegated scopes are KQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Applying the update can be a long-running operation, tracked via the `Location` and `x-ms-operation-id` response headers with a `Retry-After` interval. A 429 response includes its own `Retry-After` header. Possible error conditions include the operation not being supported for the requested item and the supplied payload being corrupted. Another parent eventhouse in the properties is accepted and ignored.
