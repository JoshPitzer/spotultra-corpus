---
plane: Fabric
spotultra_id: "241"
operation_id: Items_GetDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 241 — Items_GetDigitalTwinBuilderDefinition

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder.json` — the operation located by `"x-spotultra-spotultra-id": "241"` on the Fabric plane. The `parameters` array lists the `workspaceId` and `digitaltwinbuilderId` path parameters and one optional query parameter, `format`; there is no `"in": "body"` parameter, so no request body is required. The operation is flagged `x-ms-fabric-sdk-long-running-operation: true`. This call reads the item's definition rather than modifying it. Although the spec's required delegated scope for it is Item.ReadWrite.All (not the read-only Item.Read.All that the plain get-properties operation, id 239, accepts) and it is issued as an HTTP POST rather than GET, this corpus classifies definition-retrieval operations as `is_write: false`, since the operation returns the current definition without modifying anything.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder.json` (spec record)

Returns the specified DigitalTwinBuilder public definition. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].summary`)
Digital Twin Builder item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].description`)
"When you get a digitaltwinbuilder public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the digital twin builder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].description`)
Limitations: "This API is blocked for a digitaltwinbuilder with an encrypted sensitivity label." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition`, with an optional `format` query parameter ("The format of the DigitalTwinBuilder public definition" (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition"]["post"].parameters[2].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilder/items/get-digital-twin-builder-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Response `200 OK` returns a `DigitalTwinBuilderDefinitionResponse` containing a `definition` object with a `format` and a `parts` array, each part having `path`, `payload` (base64), and `payloadType`.
`202 Accepted` indicates retrieval is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `OperationNotSupportedForItem` — Operation not supported for requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
