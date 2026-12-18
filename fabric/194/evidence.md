---
plane: Fabric
spotultra_id: "194"
operation_id: Items_UpdateDataBuildToolJob
capability: data-factory/data-build-tool-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 194 — Items_UpdateDataBuildToolJob

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "194"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Updates the properties of the specified DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["patch"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["patch"].description`)
Permissions: the caller must have *read and write* permissions for the DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"]["patch"].description`)
Request body: description (optional, string, max 256 characters); displayName (optional, string — "must follow naming rules according to item type" (`definitions["dataBuildToolJob.CreateDataBuildToolJobRequest"].properties.displayName.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/update-data-build-tool-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}.
URI parameters: dataBuildToolJobId (path, required, uuid); workspaceId (path, required, uuid).
200 OK response returns the updated DataBuildToolJob object.
429 response returns a Retry-After header.
Other status codes: ItemNotFound - The requested item was not found; InvalidRequest - Invalid update request.
Sample request shows a PATCH body with only `displayName` and `description` updated.

## Service behaviour

The upstream spec marks both `displayName` and `description` optional and states no rule that a
request must send either. On 2026-12-17 (UTC), in a development tenant, this operation was sent
with the workspace and DataBuildToolJob IDs and an empty body. It answered 400 with error code
`InvalidInput`, the message `The request has an invalid input`, and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`, as Fabric 151 does for an
AppBackend. The spec copy therefore gives `dataBuildToolJob.UpdateDataBuildToolJobRequest`
`minProperties: 1`, and the contract's body root carries `min_properties: 1`: a request must send
at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
