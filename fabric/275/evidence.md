---
plane: Fabric
spotultra_id: "275"
operation_id: Items_UpdateEventSchemaSet
capability: event-schema-sets/event-schema-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 275 — Items_UpdateEventSchemaSet

## Spec source

`tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` — the operation located by `"x-spotultra-spotultra-id": "275"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` (spec record)

Updates properties of the specified EventSchemaSet. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["patch"].summary`)
Note: EventSchemaSets item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["patch"].description`)
Permissions: the caller must have read and write permissions for the workspace. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/update-event-schema-set

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}`.
Request body (`UpdateEventSchemaSetRequest`): `displayName` (optional, the EventSchemaSet display name) and `description` (optional, maximum length 256 characters).
200 response returns the updated `EventSchemaSet` object.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Service behaviour

The upstream spec marks both `displayName` and `description` optional and states no rule that a
request must send either. On 2026-12-17 (UTC), in a development tenant, this operation was sent
with the workspace and EventSchemaSet IDs and an empty body. It answered 400 with error code
`InvalidInput`, the message `The request has an invalid input`, and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`, as Fabric 151 and 194 do.
The spec copy therefore gives `eventSchemaSet.UpdateEventSchemaSetRequest` `minProperties: 1`, and the contract's body root
carries `min_properties: 1`: a request must send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `eventSchemaSet/swagger.json` paths["/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
