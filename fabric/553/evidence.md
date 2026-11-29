---
plane: Fabric
spotultra_id: "553"
operation_id: Items_GetOrgAppDefinition
capability: apps/org-apps/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 553 — Items_GetOrgAppDefinition

## Spec source

`tools/sources/authoring/apps/actions/org-apps.json` — the operation located by `"x-spotultra-spotultra-id": "553"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-apps.json` (spec record)

"Returns the specified OrgApp public definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].description`)
"When you get an OrgApp's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].description`)
Permissions: "The caller must have *read and write* permissions for the OrgApp." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition`, with an optional `format` query parameter — "The format of the OrgApp public definition. Additional `format` types may be added over time." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].parameters[2].description`)
Responses: 200 OK returns an `OrgAppDefinitionResponse` object containing `definition` (an `OrgAppPublicDefinition` with `format` and a `parts` array of `OrgAppPublicDefinitionPart`, each with `path`, `payload`, and `payloadType`). 202 Accepted — "Request accepted. Retrieving the definition is in progress." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].responses["202"].description`) — with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
Other status codes: "Common error codes: OperationNotSupportedForItem - Operation not supported for requested item." (`paths["/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgapp/items/get-org-app-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid); `orgAppId` (path, required, uuid); `format` (query, optional, string).
429 Too Many Requests: rate limit exceeded, with `Retry-After` header.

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
