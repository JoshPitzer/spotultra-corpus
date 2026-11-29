---
plane: Fabric
spotultra_id: "546"
operation_id: Items_GetOrgAppAudienceDefinition
capability: apps/org-app-audiences/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 546 — Items_GetOrgAppAudienceDefinition

## Spec source

`tools/sources/authoring/apps/actions/org-app-audiences.json` — the operation located by `"x-spotultra-spotultra-id": "546"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-app-audiences.json` (spec record)

Permissions: the caller must have read and write permissions for the OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/get-org-app-audience-definition

Returns the specified OrgAppAudience public definition. This API supports long running operations (LRO). When you get an OrgAppAudience's public definition, the sensitivity label is not part of the definition.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` and `orgAppAudienceId` are both required in the path; `format` is an optional query value choosing the format of the returned OrgAppAudience public definition — `OrgAppAudienceV1` today, with more formats possibly added later.
Responses: `200 OK` returns an `OrgAppAudienceDefinitionResponse` containing a `definition` (`OrgAppAudiencePublicDefinition`) made up of `parts`, each with a `path`, base64 `payload`, and `payloadType`; `202 Accepted` means retrieval is still in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests returns a `Retry-After` header.
Other error codes: `OperationNotSupportedForItem` — operation not supported for the requested item.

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

## Request contract — the definition format is not dispatchable

The spec's closed set for `query:format` names one value, `OrgAppAudienceV1`, and Microsoft
refuses it: `400 InvalidDefinitionFormat` — "Requested item definition format is invalid". The
identical request with `format` omitted returns `200` and the full definition — two
`InlineBase64` parts, `definition.json` and `.platform`.

`query_parameters:format` is therefore absent from this operation's request shape, its contract
and its value directory, and is not replaced with an open or guessed token. Microsoft's public
OrgAppAudience definition article
(https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/orgappaudience-definition,
retrieved 2026-08-26) names no format string either — only that the item's definition is JSON.

The **response** still declares its own optional `definition.format`, because the service may
report a format it will not accept as an input; only the request slot is absent.
