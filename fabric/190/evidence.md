---
plane: Fabric
spotultra_id: "190"
operation_id: Items_ListDataBuildToolJobs
capability: data-factory/data-build-tool-job/list
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 190 — Items_ListDataBuildToolJobs

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "190"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Returns a list of DataBuildToolJobs from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].description`)
recursive: "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].parameters[1].description`)
rootFolderId: "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].parameters[2].description`)
continuationToken: "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/list-data-build-tool-jobs

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs, with optional query parameters recursive, rootFolderId, continuationToken.
200 OK response returns a DataBuildToolJobs object: a `value` array of DataBuildToolJob items, plus optional `continuationToken` and `continuationUri` for paging.
Each DataBuildToolJob item includes id, displayName, description, type, workspaceId, folderId, tags, defaultIdentity, sensitivityLabel, and properties.oneLakeRootPath.
429 response returns a Retry-After header and an ErrorResponse.
Common error code on other status codes: InvalidItemType - Invalid item type.

## Upstream change

The spec copy was brought to `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
