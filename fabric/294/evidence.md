---
plane: Fabric
spotultra_id: "294"
operation_id: Items_GetEventstreamDefinition
capability: eventstream/eventstream/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 294 — Items_GetEventstreamDefinition

## Spec source

`tools/sources/authoring/eventstream/actions/eventstream.json` — the operation located by `"x-spotultra-spotultra-id": "294"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/eventstream.json` (spec record)

"Returns the specified eventstream public definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition"]["post"].description`)
"When you get an eventstream public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition"]["post"].description`)
"## Permissions — The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition"]["post"].description`)
"## Required Delegated Scopes — Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition"]["post"].description`)
"## Limitations — This API is blocked for an eventstream with an encrypted sensitivity label." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/items/get-eventstream-definition

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
`format` (query, string) selects which format the eventstream public definition is returned in.
`200` returns an `EventstreamDefinitionResponse` whose `definition` (`EventstreamDefinition`) has a `format` and a list of `parts`; every part has `path`, `payload` and `payloadType`.
`202` means the request was taken and the definition is still being retrieved; the response carries `Location`, `x-ms-operation-id` and `Retry-After` headers.
Other statuses use the common error code `OperationNotSupportedForItem`, returned when the requested item does not support this operation.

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
