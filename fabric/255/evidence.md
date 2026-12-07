---
plane: Fabric
spotultra_id: "255"
operation_id: Staging_Delete_Custom_Library_(beta)
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 255 — Staging_Delete_Custom_Library_(beta)

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "255"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Deletes a library from environment. It supports deleting one file at a time. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].summary`)
Note: This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. This beta API will be deprecated on March 31, 2027, and replaced by a stable version, available here. The new version introduces breaking changes and is not backward compatible. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].description`)
Permissions: Write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].description`)
Required Delegated Scopes: Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].description`)
URI Parameters: `environmentId` (path, required, string (uuid)); `workspaceId` (path, required, string (uuid)); `libraryToDelete` (query, required, string) — "The library file to be deleted. The library name needs to include its extension, for example samplefile.jar." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].parameters[2].description`)
Per the spec (`x-spotultra-spotultra-id: "255"`): summary "Deletes a library from environment. It supports deleting one file at a time." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].summary`) — this summary does not itemize supported file formats, unlike sibling 260's own summary, which does list .jar, .py, .whl, and .tar.gz.
Description states this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use; it will be deprecated on March 31, 2027 and replaced by the stable version (Staging_DeleteCustomLibrary), which introduces breaking changes and is not backward compatible. The listed incompatible change in the Release version: "The request URL structure has changed: the library name to be removed is now specified directly in the URL path, rather than as a query parameter in the libraries collection." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].description`)
Parameters per spec: `workspaceId` (path, required), `environmentId` (path, required), `libraryToDelete` (query, required, string) — "The library file to be deleted. The library name needs to include its extension, for example samplefile.jar." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["delete"].parameters[2].description`) There is no `libraryName` path parameter and no request body.

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/delete-custom-library(beta)

Deprecation Notice: It is recommended to migrate your integration to use the Release version. The following incompatible change was introduced in the Release version: the request URL structure has changed — the library name to be removed is now specified directly in the URL path, rather than as a query parameter in the libraries collection.
Responses: success returns 200 OK; exceeding the service rate limit returns 429 Too Many Requests with a `Retry-After` header; among the common error codes for other statuses is `EnvironmentValidationFailed`, which asks for a library name in a valid format such as .jar, .py, .whl, .tar.gz, or environment.yml.

Permissions per spec: Write permission for the environment item. Required Delegated Scopes: `Environment.ReadWrite.All` only (no `Item.ReadWrite.All` alternative listed).
Common error per spec: `EnvironmentValidationFailed` — provide a library name with a valid format such as .jar, .py, .whl, .tar.gz, or environment.yml.
429 response returns a `Retry-After` header per spec.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"].delete in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation's description in the Fabric REST API specification (environment/swagger.json paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"].delete, commit 3f8600f9, 2026-11-10) says this beta API will be deprecated on March 31, 2027 and replaced by a stable version; the corpus snapshot of August 2026 gave August 31, 2026. The released version is fabric/260 (The released version takes the library name in the path (DELETE .../staging/libraries/{libraryName}); the deprecation notice links staging/delete-custom-library.). Read again on 2026-12-06 at commit e2ebfafd (2026-12-01): the description still gives March 31, 2027 and links the same stable version.

- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/environment/swagger.json
- https://github.com/microsoft/fabric-rest-api-specs/blob/e2ebfafd2650b41017d85e5dbfa5cf15af96efd6/environment/swagger.json
