---
plane: Fabric
spotultra_id: "408"
operation_id: Items_GetKQLQuerysetDefinition
capability: kql/kql-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 408 — Items_GetKQLQuerysetDefinition

## Spec source

`tools/sources/authoring/kql/actions/kql-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "408"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-queryset.json` (spec record)

Permissions: the caller must have read and write permissions for the KQL queryset. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition"]["post"].description`)
Required Delegated Scopes: KQLQueryset.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition"]["post"].description`)
`format` — the format of the KQL queryset public definition. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqlqueryset/items/get-kql-queryset-definition

Returns the specified KQL queryset public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition`, with optional parameter `format`.
Responses: 200 OK returns a `KQLQuerysetDefinitionResponse` object containing `definition`; 202 Accepted indicates retrieving the definition is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
The returned `definition` is a `KQLQuerysetDefinition` object with `format` and `parts` (an array of `KQLQuerysetDefinitionPart`, each with `path`, `payload`, and `payloadType`); the sample response's parts cover the queryset's tabs, its data sources and its `.platform` metadata file, each carrying a base64-encoded `payload` with `payloadType` `InlineBase64`, the only value the contract defines.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error code `OperationNotSupportedForItem` — operation not supported for the requested item.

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
