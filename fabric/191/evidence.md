---
plane: Fabric
spotultra_id: "191"
operation_id: Items_CreateDataBuildToolJob
capability: data-factory/data-build-tool-job/create
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 191 — Items_CreateDataBuildToolJob

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "191"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Creates a DataBuildToolJob in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].description`)
"To create a DataBuildToolJob with a definition, refer to DataBuildToolJob article." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].description`)
Limitations: "To create a DataBuildToolJob, the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].description`)
Request body: displayName (required) — "The DataBuildToolJob display name. The display name must follow naming rules according to item type." (`definitions["dataBuildToolJob.CreateDataBuildToolJobRequest"].properties.displayName.description`); description (optional, max 256 characters); folderId (optional — if not specified the workspace is used as the folder); definition (optional DataBuildToolJobPublicDefinition); sensitivityLabelSettings (optional).
Responses: 201 Created returns the created DataBuildToolJob; 202 Accepted means "DataBuildToolJob provisioning in progress" (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["post"].responses["202"].description`) and returns Location, x-ms-operation-id, and Retry-After headers for tracking the long-running operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/create-data-build-tool-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs.
429 response returns Retry-After header.
Other status codes: InvalidItemType - Item type is invalid; ItemDisplayNameAlreadyInUse - Item display name is already used; CorruptedPayload - The provided payload is corrupted; WorkspaceItemsLimitExceeded - Workspace item limit exceeded.
Sample requests show two body shapes for `POST /v1/workspaces/{workspaceId}/dataBuildToolJobs`: only `displayName` (string, required) and `description` (string, optional), or those plus the optional `definition`, whose `parts` array holds a `DataBuildToolJobV1.json` part and a `.platform` part, each with `path`, a base64-encoded `payload` and `payloadType` (`InlineBase64`).

## Request contract — the definition format is not a dispatchable value

The service accepts no `definition.format` for a dbt job. The spec's closed value set names one
value, `DataBuildToolJobV1`, and Microsoft refuses it with `400 InvalidDefinitionFormat` —
"Requested item definition format is invalid" — while the identical request with the member
omitted succeeds. From the other direction, `Items_GetDataBuildToolJobDefinition` (fabric/195)
returns **no** `definition.format` for a dbt job, so the service stores no format for this item
type.

`body:definition.format` is therefore absent from this operation's request shape, its contract and
its value directory. It is **not** replaced with an open string or another format token: the value
this service accepts is "unset", not some other name.

The request shape uses a request-only copy of the captured definition object, so fabric/195's
response — which still declares an optional `definition.format` — keeps it, along with the enum
that response uses.

The `definition.parts` item members are as captured. The rule that every part carries `path`,
`payload` and `payloadType` is declared on the Data Pipeline family (fabric/200, fabric/213) and is
not generalized to this item type.

## Upstream change

The spec copy was brought to `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
- `response.variants[201].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[201].discriminators`
