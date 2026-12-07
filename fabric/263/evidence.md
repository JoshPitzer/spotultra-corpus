---
plane: Fabric
spotultra_id: "263"
operation_id: Staging_List_Libraries_(beta)
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 263 — Staging_List_Libraries_(beta)

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "263"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Get environment staging libraries. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true"]["get"].summary`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true"]["get"].description`)
Permissions: Read permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All or Environment.Read.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/list-libraries(beta)

Note: this API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. This beta API will be deprecated on March 31, 2027, and replaced by a stable version (Staging - List Libraries). The new version introduces breaking changes and is not backward compatible.
When calling this API, callers must specify `true` as the value for the query parameter `beta` (`preview` is still supported for backward compatibility and behaves the same as `beta`).
Deprecation notice: the `beta` query parameter currently defaults to `true`; starting March 31, 2027, the default value will change to `false`. It is recommended to migrate to the Release version.
Incompatible changes introduced in the Release version: different response format and schema structure; enhanced library properties in the response; updated field names and data types; improved error handling and messages.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta={beta}`. Unlike the release version, this beta interface documents no `continuationToken` query parameter.
Response schema `LibrariesPreview` contains `customLibraries` (a `CustomLibraries` object with `jarFiles`, `pyFiles`, `rTarFiles`, `wheelFiles` string arrays) and `environmentYml` (a raw string, described as "Feed libraries").
The `200 OK` response carries optional `customLibraries.wheelFiles`, `.pyFiles`, `.jarFiles` and `.rTarFiles` string arrays plus an optional `environmentYml` string that lists the external dependencies.
429 response returns a `Retry-After` header.
Common error: `EnvironmentLibrariesNotFound` — this environment does not have any staging libraries.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation's description in the Fabric REST API specification (environment/swagger.json paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true"].get, commit 3f8600f9, 2026-11-10) says this beta API will be deprecated on March 31, 2027 and replaced by a stable version; the corpus snapshot of August 2026 gave August 31, 2026. The released version is fabric/262 (Released twin at the same method and path; the deprecation notice links the released page.). Read again on 2026-12-06 at commit e2ebfafd (2026-12-01): the description still gives March 31, 2027 and links the same stable version.

- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/environment/swagger.json
- https://github.com/microsoft/fabric-rest-api-specs/blob/e2ebfafd2650b41017d85e5dbfa5cf15af96efd6/environment/swagger.json
