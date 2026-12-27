---
plane: Fabric
spotultra_id: "902"
operation_id: Items_CreatePostgreSQLDatabase
capability: databases/postgresql-database/create-postgre-sql-database
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 902 — Items_CreatePostgreSQLDatabase

## Operation

POST `/v1/workspaces/{workspaceId}/postgreSQLDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a PostgreSQL database item in a Fabric workspace. The body needs `displayName` and may carry `description` and `folderId` (the workspace root when omitted). It may also carry either a `definition` holding a schema in the `pgschema` format, or a `creationPayload`, but not both.

A `definition` has one required `definition.pgschema` part and an optional `.platform` metadata part, each Base64-encoded. The `creationPayload` has only `originatingProduct`, an informational note of which product asked for the database; it is not an identity or authorization claim.

## What it returns or changes

The call can be long-running. It returns 201 with the created item, or it returns 202 with `Location`, `x-ms-operation-id` and `Retry-After` headers while the work is in progress, to be followed with fabric/91 and, for the result, fabric/92. The 201 body has the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `defaultIdentity` and `sensitivityLabel`, plus `properties`: `databaseName`, the service-assigned name of the underlying PostgreSQL database (separate from the display name), and `serverFqdn`, the host name of its server. Clients need both to connect. Documented errors are `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `InvalidItemDisplayName`, `CorruptedPayload` and `InvalidWorkloadPayload`.

## Who can call it and at what scope

The change is scoped to one workspace. The caller needs at least the *contributor* workspace role. Required delegated scope: Item.ReadWrite.All. The tenant admin switch *PostgreSQL database (preview)* must be enabled for the calling principal. Users, service principals and managed identities are all supported.

## Limitations

The PostgreSQL database item is in Preview. The workspace must be on a supported Fabric capacity. The display name can be at most 63 characters, including one given in the `.platform` part. All definition parts together must not exceed 128 MB. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. In one development tenant every create was refused with 403 `FeatureNotAvailable`; the feature is not offered in every region.
