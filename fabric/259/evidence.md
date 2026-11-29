---
plane: Fabric
spotultra_id: "259"
operation_id: Staging_RemoveExternalLibrary
capability: spark/staging-libraries/remove-external-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 259 — Staging_RemoveExternalLibrary

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "259"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Permissions: Write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary"]["post"].description`)
Request body (`RemoveExternalLibrariesRequest`): `name` (string, required) — "The name of library." (`definitions["environment.Library"].properties.name.description`); `version` (string, required) — "The version of external library." (`definitions["environment.ExternalLibrary"].properties.version.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/remove-external-library

Delete a spark external library from an environment. This API allows one library deletion at a time.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary`.
URI parameters: `workspaceId` (path, required), `environmentId` (path, required).
Request body (required) is a JSON object with two required string members, `name` and `version`, identifying the external library to remove; no other members are allowed.
200 response has no body.
Common error: `EnvironmentValidationFailed` — provide a valid request.
429 response returns a `Retry-After` header.
