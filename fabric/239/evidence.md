---
plane: Fabric
spotultra_id: "239"
operation_id: Items_GetDigitalTwinBuilder
capability: ontologies/digital-twin-builder/get
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 239 — Items_GetDigitalTwinBuilder

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder.json` — the operation located by `"x-spotultra-spotultra-id": "239"` on the Fabric plane. The `parameters` array lists only the `workspaceId` and `digitaltwinbuilderId` path parameters — there is no `"in": "body"` parameter and no query parameters, so this operation takes no request body and no optional filters.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder.json` (spec record)

Returns properties of the specified DigitalTwinBuilder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["get"].summary`)
Digital Twin Builder item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["get"].description`)
Permissions: the caller must have *read* permissions for the digital twin builder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilder/items/get-digital-twin-builder

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}`.
Response `200 OK` returns a `DigitalTwinBuilder` object with `type` (string, always present) and optional members including `id`, `displayName`, `description`, `workspaceId` and `sensitivityLabel.id` (strings).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `ItemNotFound` — The requested item was not found.

## Upstream change

The spec copy was brought to `digitalTwinBuilder/swagger.json` paths["/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
