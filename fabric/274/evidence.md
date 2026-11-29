---
plane: Fabric
spotultra_id: "274"
operation_id: Items_GetEventSchemaSet
capability: event-schema-sets/event-schema-set/get
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 274 — Items_GetEventSchemaSet

## Spec source

`tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` — the operation located by `"x-spotultra-spotultra-id": "274"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` (spec record)

Returns properties of the specified EventSchemaSet. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["get"].summary`)
Note: EventSchemaSets item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["get"].description`)
Permissions: the caller must have read permissions for the workspace. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/get-event-schema-set

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}`.
Response is a single `EventSchemaSet` object with fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `properties` (`EventSchemaSetProperties`, containing `oneLakeRootPath`), and `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `eventSchemaSet/swagger.json` paths["/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
