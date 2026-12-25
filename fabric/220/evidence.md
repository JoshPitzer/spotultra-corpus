---
plane: Fabric
spotultra_id: "220"
operation_id: Items_GetDataflowDefinition
capability: dataflows/dataflow-definition/get
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 220 — Items_GetDataflowDefinition

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-definition.json` — the operation located by `"x-spotultra-spotultra-id": "220"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-definition.json` (spec record)

"Returns the specified Dataflow public definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition"]["post"].description`)
"When you get a Dataflow's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition"]["post"].description`)
Permissions: "The caller must have *read and write* permissions for the dataflow." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition"]["post"].description`)
Required Delegated Scopes: "Dataflow.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition`, with an optional `format` query parameter for "the format of the dataflow public definition." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition"]["post"].parameters[2].description`)
Responses: 200 OK returns a `DataflowDefinitionResponse` containing the `definition` (a `DataflowDefinition` object made of a `format` string and a `parts` array of `DataflowDefinitionPart` objects, each with `path`, `payload`, and `payloadType`); 202 Accepted means "Retrieving the definition is in progress," (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition"]["post"].responses["202"].description`) returning `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation; 429 Too Many Requests indicates the service rate limit was exceeded, with a `Retry-After` header; other status codes include the common error `OperationNotSupportedForItem`.

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/get-dataflow-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
`POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition` returns a `200` response whose `definition` object holds an optional string `format` and an always-present `parts` array; each part has string members `path`, `payload` and `payloadType`, where `payloadType` is defined with the value `InlineBase64` (a Base64-encoded payload). The parts in the documented response are `queryMetadata.json`, `mashup.pq`, a mapping data flow `.mdf` file and `.platform`.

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

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `format` left out, the definition was returned.
