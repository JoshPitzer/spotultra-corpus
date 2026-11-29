---
plane: Fabric
spotultra_id: "260"
operation_id: Staging_DeleteCustomLibrary
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 260 — Staging_DeleteCustomLibrary

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "260"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Delete a custom library from environment. It supports deleting one file at a time. The supported file formats are .jar, .py, .whl, and .tar.gz. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["delete"].summary`)
Permissions: Write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["delete"].description`)
URI parameters: `workspaceId` (path, required), `environmentId` (path, required), `libraryName` (path, required) — "The library name to be deleted. The library name needs to include its extension if it is a custom library, for example `samplefile.jar`." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/delete-custom-library

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}`.
Request: `DELETE .../staging/libraries/{libraryName}`, where the required `libraryName` path parameter (string) is the library file name including its extension; there is no request body.
200 response has no body.
Common error: `EnvironmentValidationFailed` — provide a name of a valid library.
429 response returns a `Retry-After` header.
