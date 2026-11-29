---
plane: Fabric
spotultra_id: "109"
operation_id: Workspaces_ListGitConnections
capability: tenant-inventory-audit/admin-workspaces/discover-git-connections
method: GET
path: /v1/admin/workspaces/discoverGitConnections
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 109 — Workspaces_ListGitConnections

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "109"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` (spec record)

Returns a list of Git connections. (`paths["/v1/admin/workspaces/discoverGitConnections"]["get"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/workspaces/discoverGitConnections"]["get"].description`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workspaces/discoverGitConnections"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/discoverGitConnections"]["get"].description`)
Limitations: Maximum 25 requests per minute. (`paths["/v1/admin/workspaces/discoverGitConnections"]["get"].description`)
`continuationToken` — a token for retrieving the next page of results. (`paths["/v1/admin/workspaces/discoverGitConnections"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/list-git-connections

This API supports pagination. A maximum of 1,000 records can be returned per request. With the continuation token provided in the response, you can get the next 1,000 records.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workspaces/discoverGitConnections`, with optional parameter `continuationToken`.
Response `GitConnections` object contains `value` (array of `GitConnectionDetails`), plus `continuationToken` and `continuationUri` for the next result batch.
`GitConnectionDetails` fields: `workspaceId`, `gitProviderDetails` (either `AzureDevOpsDetails` or `GitHubDetails`).
`AzureDevOpsDetails` fields: `organizationName`, `projectName`, `gitProviderType`, `repositoryName`, `branchName`, `directoryName`.
`GitHubDetails` fields: `ownerName`, `customDomainName` (for GitHub Enterprise with data-residency `ghe.com` domains), `gitProviderType`, `repositoryName`, `branchName`, `directoryName`.
Other status codes: common error codes include `InsufficientPrivileges` — the caller doesn't have permissions to call the API.
