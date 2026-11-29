---
plane: Fabric
spotultra_id: "193"
operation_id: Items_GetDataBuildToolJob
capability: data-factory/data-build-tool-job/get
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 193 — Items_GetDataBuildToolJob

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "193"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Returns properties of the specified DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["get"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["get"].description`)
Permissions: the caller must have *read* permissions for the DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["get"].description`)
URI parameters: dataBuildToolJobId (path, required, uuid) — "The DataBuildToolJob ID." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["get"].parameters[1].description`); workspaceId (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/get-data-build-tool-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}.
200 OK response returns a DataBuildToolJob object with id, displayName, description, type, workspaceId, and properties.oneLakeRootPath (sample response shown).
429 response returns a Retry-After header.
Other status codes: ItemNotFound - The requested item was not found.

## Upstream change

The spec copy was brought to `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
