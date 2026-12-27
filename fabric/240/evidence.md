---
plane: Fabric
spotultra_id: "240"
operation_id: Items_UpdateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 240 — Items_UpdateDigitalTwinBuilder

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder.json` — the operation located by `"x-spotultra-spotultra-id": "240"` on the Fabric plane. The request body schema `digitalTwinBuilder.UpdateDigitalTwinBuilderRequest` has exactly two properties, `displayName` and `description` — neither marked required — and no property for the ontology/graph definition. This confirms the update covers only the item's basic metadata; the definition content is handled exclusively by the separate get-definition/update-definition operations in this same spec file.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder.json` (spec record)

Updates the properties of the specified DigitalTwinBuilder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["patch"].summary`)
Digital Twin Builder item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["patch"].description`)
Permissions: the caller must have *read and write* permissions for the digital twin builder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"]["patch"].description`)
Request body: `displayName` — "must follow naming rules according to item type" (`definitions["digitalTwinBuilder.CreateDigitalTwinBuilderRequest"].properties.displayName.description`); `description` — "Maximum length is 256 characters." (`definitions["digitalTwinBuilder.CreateDigitalTwinBuilderRequest"].properties.description.description`) Both are listed without a "required" marking in the request body table.

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilder/items/update-digital-twin-builder

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}`.
The sample request/response pair shows only `displayName` and `description` being changed, with the response returning the full updated `DigitalTwinBuilder` object.
Response `200 OK` returns the updated `DigitalTwinBuilder`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — The requested item was not found; `InvalidRequest` — Invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `digitalTwinBuilder.UpdateDigitalTwinBuilderRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

On 2026-12-25 (UTC), in a development tenant, a rename to a name with a space succeeded, and the item was stored with it, although a create (`fabric/237`) refuses one. The contract therefore holds no rule for the name.

## Upstream change

The spec copy was brought to `digitalTwinBuilder/swagger.json` paths["/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
