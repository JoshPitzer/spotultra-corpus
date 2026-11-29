---
plane: Fabric
spotultra_id: "271"
operation_id: Items_ListEventSchemaSets
capability: event-schema-sets/event-schema-set/list
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 271 — Items_ListEventSchemaSets

## Spec source

`tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` — the operation located by `"x-spotultra-spotultra-id": "271"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` (spec record)

Returns a list of EventSchemaSets from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["get"].summary`)
Note: EventSchemaSet item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["get"].description`)
Permissions: the caller must have a viewer workspace role. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["get"].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/list-event-schema-sets

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventSchemaSets`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`recursive`: Lists items in a folder and its nested folders, or just a folder only. True lists all items in the folder and its nested folders; False lists only items in the folder. The default value is true.
`rootFolderId`: filters items based on a specific root folder; if not provided, the workspace is used as the root folder.
Response `EventSchemaSets` object contains `value` (an array of `EventSchemaSet` objects), plus `continuationToken` and `continuationUri` when more records remain.
`EventSchemaSet` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `properties` (`EventSchemaSetProperties`, containing `oneLakeRootPath`), and `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `eventSchemaSet/swagger.json` paths["/workspaces/{workspaceId}/eventSchemaSets"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
