---
plane: PowerBI
spotultra_id: "61"
operation_id: WorkspaceInfo_PostWorkspaceInfo
capability: tenant-inventory-audit/scanner/post-workspace-info
method: POST
path: /v1.0/myorg/admin/workspaces/getInfo
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` — the operation located by `"x-spotultra-spotultra-id": "61"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` (spec record)

Initiates a call to receive metadata for the requested list of workspaces. (`paths["/v1.0/myorg/admin/workspaces/getInfo"]["post"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal. (`paths["/v1.0/myorg/admin/workspaces/getInfo"]["post"].description`)
Limitations: maximum 500 requests per hour; maximum 16 simultaneous requests. (`paths["/v1.0/myorg/admin/workspaces/getInfo"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/workspace-info-post-workspace-info

Important: if the `datasetSchema` or `datasetExpressions` parameters are set to `true`, metadata scanning must be fully enabled in the tenant for data to be returned.
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token, and must not be present when authentication via a service principal is used.
Request body (`RequiredWorkspaces`): `workspaces`, an array of 1 to 100 workspace IDs to be scanned.
Optional query parameters: `lineage` (return lineage info — upstream dataflows, tiles, data source IDs), `datasourceDetails` (return data source details), `datasetSchema` (return dataset schema — tables, columns, measures), `datasetExpressions` (return dataset expressions — DAX and Mashup queries), `getArtifactUsers` (return user details for items).
Response: 202 Accepted with a `ScanRequest` object (`id` (uuid), `createdDateTime` (date-time), `status` (string)); in the sample, `status` is NotStarted immediately after the call and no scan results are included, confirming the scan runs asynchronously rather than returning results directly.
