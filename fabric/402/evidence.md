---
plane: Fabric
spotultra_id: "402"
operation_id: Items_UpdateKQLDatabaseDefinition
capability: kql/kql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 402 — Items_UpdateKQLDatabaseDefinition

## Spec source

`tools/sources/authoring/kql/actions/kql-database.json` — the operation located by `"x-spotultra-spotultra-id": "402"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-database.json` (spec record)

Permissions: the caller must have *read and write* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: KQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/update-kql-database-definition

Overrides the definition for the specified KQL database. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition`, with optional query parameter `updateMetadata`.
`updateMetadata`: When set to true and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body: `definition` (required, `KQLDatabaseDefinition`) — the KQL database public definition, made of `parts`, each with a `path`, a base64-encoded `payload`, and a `payloadType` of `InlineBase64`.
200 OK indicates the request completed successfully, with no response body. 202 Accepted indicates the update definition is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking.
429 Too Many Requests returns a `Retry-After` header. Other status codes: common error codes `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates whose script held only other objects succeeded, and the tables, function, materialized view, mappings and rows left out were still there. A retention or caching period left out was reset to 365000 days. Another parent eventhouse was accepted, and the database stayed where it was.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
