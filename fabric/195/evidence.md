---
plane: Fabric
spotultra_id: "195"
operation_id: Items_GetDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 195 — Items_GetDataBuildToolJobDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "195"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Returns the specified DataBuildToolJob public definition. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].description`)
"When you get a DataBuildToolJob's definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].description`)
URI parameters: dataBuildToolJobId (path, required, uuid); workspaceId (path, required, uuid); format (query, optional, string) — "The format of the DataBuildToolJob definition." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].parameters[2].description`)
Responses: 200 OK returns a DataBuildToolJobDefinitionResponse containing a `definition` object (DataBuildToolJobPublicDefinition) with `parts`, each part having path, base64 `payload`, and `payloadType`; 202 Accepted — "Retrieving the definition is in progress," (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition"]["post"].responses["202"].description`) with Location, x-ms-operation-id, and Retry-After headers.

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/get-data-build-tool-job-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition, with optional query parameter `format`.
429 response returns a Retry-After header.
Other status codes: OperationNotSupportedForItem - Operation not supported for requested item.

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
