---
plane: Fabric
spotultra_id: "249"
operation_id: Published_ExportExternalLibraries
capability: spark/published/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 249 — Published_ExportExternalLibraries

## Spec source

`tools/sources/authoring/spark/actions/published.json` — the operation located by `"x-spotultra-spotultra-id": "249"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/published.json` (spec record)

"Export a set of external libraries published in the environment in `YML` format." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries"]["get"].summary`)
Permissions: "Read permission for the environment item." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All or Environment.Read.All or Environment.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries"]["get"].description`)
Documented error code: `EnvironmentLibrariesNotFound` — "This environment does not have any published external libraries." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/published/export-external-libraries

No beta or deprecation notice appears on this page.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
The successful response has no named JSON schema; its content type is `application/octet-stream`, meaning the body is the raw `YML` file content rather than a structured JSON object.
No pagination is mentioned for this operation.
