---
plane: Fabric
spotultra_id: "172"
operation_id: Items_GetCopyJobDefinition
capability: data-factory/copy-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 172 — Items_GetCopyJobDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "172"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

"Returns the specified CopyJob public definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition"]["post"].description`)
"When you get a CopyJob's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition"]["post"].description`)
"Permissions: The caller must have *read and write* permissions for the copy job." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/get-copy-job-definition

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition`, which can also be called as `POST .../getDefinition?format={format}`.
URI parameter `format` (query, optional, string) selects which format the CopyJob public definition is expressed in.
Responses: 200 OK returns a `CopyJobDefinitionResponse`; 202 Accepted means the definition is still being retrieved and comes with `Location`, `x-ms-operation-id` and `Retry-After` headers; 429 Too Many Requests means the rate limit was hit and includes a `Retry-After` header; other status codes carry the common error code `OperationNotSupportedForItem`, used when the requested item does not support the operation.
`CopyJobDefinitionResponse`: its `definition` member (`CopyJobDefinition`) is the CopyJob's public definition object.
`CopyJobDefinition`: `format` (string) says which format the copy job definition uses, and `parts` (`CopyJobDefinitionPart[]`) is the array of definition parts.
`CopyJobDefinitionPart`: `path` (string) is the part's path, `payload` (string) is its content, and `payloadType` (`PayloadType`) is the payload's type, for now only `InlineBase64`.
Sample response body: a `definition` object whose always-present `parts` array holds a `copyjob-content.json` part and a `.platform` part, each with `path` (string), an elided `payload` (string) and `payloadType` (string, `InlineBase64` in the contract).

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
