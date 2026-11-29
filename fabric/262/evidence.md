---
plane: Fabric
spotultra_id: "262"
operation_id: Staging_ListLibraries
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 262 — Staging_ListLibraries

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "262"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Get a list of libraries staged into environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false"]["get"].summary`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false"]["get"].description`)
Permissions: Read permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All or Environment.Read.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false"]["get"].description`)
Response schema `Libraries` contains `libraries` (an array of `CustomLibrary` or `ExternalLibrary` items — "All custom and external libraries (.py, .whl, .jar, .tar.gz and external)" (`definitions["environment.Libraries"].properties.libraries.description`)), plus `continuationToken` and `continuationUri`.

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/list-libraries

Note: calls must carry `beta=false`. The beta variant that this release replaces is scheduled for deprecation on March 31, 2027.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta={beta}`, with optional `continuationToken` query parameter.
`CustomLibrary` has `libraryType: Custom` and `name`. `ExternalLibrary` has `libraryType: External`, `name`, and `version`.
The `200 OK` response lists entries in an optional `libraries` array; each entry has `libraryType` (`Custom` or `External`) and `name`, both always present strings, and `External` entries can also carry a `version` string.
429 response returns a `Retry-After` header.
Common error: `EnvironmentLibrariesNotFound` — this environment does not have any staging libraries.
