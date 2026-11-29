---
plane: PowerBI
spotultra_id: "25"
operation_id: Datasets_GetDatasetsAsAdmin
capability: tenant-inventory-audit/admin-datasets/list
method: GET
path: /v1.0/myorg/admin/datasets
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 25 — Datasets_GetDatasetsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-datasets.json` — the operation located by `"x-spotultra-spotultra-id": "25"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-datasets.json` (spec record)

Returns a list of datasets for the organization. (`paths["/v1.0/myorg/admin/datasets"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/datasets"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/datasets"]["get"].description`)
Limitations: maximum 50 requests per hour or 5 requests per minute, per tenant. (`paths["/v1.0/myorg/admin/datasets"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/datasets-get-datasets-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/datasets`, with optional parameters `$filter`, `$top`, `$skip`.
`$filter` returns a subset of results based on an OData filter condition. `$top` returns only the first n results. `$skip` skips the first n results.
Response `AdminDatasets` (OData wrapper) contains `@odata.context` and `value` (array of `AdminDataset`).
`AdminDataset` fields include: `id`, `name`, `addRowsAPIEnabled`, `configuredBy` (the dataset owner), `createdDate`, `description`, `isRefreshable` (true when recently refreshed or configured for automatic refresh with connection mode 'Import'; false for DirectQuery or LiveConnection regardless of refresh setup), `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isInPlaceSharingEnabled` (whether the dataset can be shared with external users in their own tenant), `isOnPremGatewayRequired`, `targetStorageMode`, `upstreamDataflows`, `webUrl`, `createReportEmbedURL`, `qnaEmbedURL`, `queryScaleOutSettings`, `ContentProviderType`, `Encryption` (only applicable when `$expand` is specified), and `workspaceId` (returned only in GetDatasetsAsAdmin).
Sample response shows a dataset with `id`, `name`, `addRowsAPIEnabled`, `configuredBy`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `isInPlaceSharingEnabled`, and `workspaceId`.
