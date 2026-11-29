---
plane: Fabric
spotultra_id: "106"
operation_id: Workspaces_ListWorkspaces
capability: workspaces-folders/workspaces/list
method: GET
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 106 — Workspaces_ListWorkspaces

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "106"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces"]["get"].description`)
`continuationToken` — a token for retrieving the next page of results. (`paths["/v1/workspaces"]["get"].parameters[1].description`)
`preferWorkspaceSpecificEndpoints` — controls whether to include the workspace-specific API endpoint per workspace. (`paths["/v1/workspaces"]["get"].parameters[2].description`)
`WorkspaceType` values: `Personal` — "My folder or My workspace used to manage user items" (`definitions["common.WorkspaceType"]["x-ms-enum"].values[0].description`); `Workspace` — "Workspace used to manage the Fabric items" (`definitions["common.WorkspaceType"]["x-ms-enum"].values[1].description`); `AdminWorkspace` — "Admin monitoring workspace. Contains admin reports such as the audit report and the usage and adoption report." (`definitions["common.WorkspaceType"]["x-ms-enum"].values[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/list-workspaces

Returns a list of workspaces the principal can access. Use the roles query parameter to filter results by the principal workspace role. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces`, with optional parameters `roles`, `continuationToken`, `preferWorkspaceSpecificEndpoints`.
`roles` — a list of roles, comma-separated; if not provided, all workspaces are returned.
Response `Workspaces` object contains `value` (array of `Workspace`), plus `continuationToken` and `continuationUri` for the next result batch when more records remain.
`Workspace` fields: `id`, `displayName`, `description`, `type` (`Personal`, `Workspace`, or `AdminWorkspace`), `capacityId`, `apiEndpoint` (returned only when `preferWorkspaceSpecificEndpoints` is enabled, allows API access over private links), `domainId`, `tags`, `capacityRegion`.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error codes include `InvalidParameter` (invalid workspace role) and `UnknownError`.
