---
plane: Fabric
spotultra_id: "248"
operation_id: Items_GetEnvironmentDefinition
capability: spark/environment/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 248 — Items_GetEnvironmentDefinition

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "248"` on the Fabric plane. The spec's `parameters` array for this operation lists only the `workspaceId` path parameter, the `environmentId` path parameter, and an optional `format` query parameter — there is no `"in": "body"` parameter, so this operation does not require a request body.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

When you get a environment's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Environment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition"]["post"].description`)
Limitations: this API is blocked for a environment with an encrypted sensitivity label. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/get-environment-definition

Returns the specified environment public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition`, with an optional `format` query parameter (the format of the environment public definition).
The documented request has no request body — only path parameters (`workspaceId`, `environmentId`) and the optional `format` query parameter.
Response `200 OK` returns an `EnvironmentDefinitionResponse` containing a `definition` (`EnvironmentDefinition` with `format` and a `parts` array of `path`, `payload`, `payloadType`).
`202 Accepted` indicates retrieving the definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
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
