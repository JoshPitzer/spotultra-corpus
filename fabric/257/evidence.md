---
plane: Fabric
spotultra_id: "257"
operation_id: Staging_ExportExternalLibraries
capability: spark/staging-libraries/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 257 — Staging_ExportExternalLibraries

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "257"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Export a set of external libraries saved in the environment in YML format. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries"]["get"].summary`)
Permissions: Read permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All or Environment.Read.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/export-external-libraries

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries`.
URI parameters: `workspaceId` (path, required), `environmentId` (path, required) — no query parameters.
200 response media type: `application/octet-stream`.
Common error: `EnvironmentLibrariesNotFound` — this environment does not have any staging external libraries.
429 response returns a `Retry-After` header.
