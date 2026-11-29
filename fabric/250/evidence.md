---
plane: Fabric
spotultra_id: "250"
operation_id: Published_ListLibraries
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 250 — Published_ListLibraries

## Spec source

`tools/sources/authoring/spark/actions/published.json` — the operation located by `"x-spotultra-spotultra-id": "250"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/published.json` (spec record)

"Get environment published libraries." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false"]["get"].summary`)
"This API is a release version of a beta version due to be deprecated on March 31, 2027." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=false"]["get"].description`) Callers must set the query parameter `beta` to `false` (the older `preview` query parameter is still accepted and behaves the same as `beta`).
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false"]["get"].description`)
Permissions: "Read permission for the environment item." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All or Environment.Read.All or Environment.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false"]["get"].description`)
Documented error code: `EnvironmentLibrariesNotFound` — "This environment does not have any published libraries." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/published/list-libraries

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response schema `Libraries` contains `libraries` (array of `Library`, each a custom or external library identified by `libraryType` and `name`), plus pagination fields `continuationToken` and `continuationUri`.
A 429 response returns a `Retry-After` header indicating how long to wait before retrying.
