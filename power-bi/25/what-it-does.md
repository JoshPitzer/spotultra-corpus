---
plane: PowerBI
spotultra_id: "25"
operation_id: Datasets_GetDatasetsAsAdmin
capability: tenant-inventory-audit/admin-datasets/list
method: GET
path: /v1.0/myorg/admin/datasets
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 25 — Datasets_GetDatasetsAsAdmin

## Operation

GET `/v1.0/myorg/admin/datasets` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns a list of datasets for the whole organization, not only the datasets the caller personally owns or has been granted access to. It works across every workspace in the tenant in a single call. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

The caller can narrow or page through the result with optional query parameters: `$filter` restricts the list to a subset using an OData filter condition, `$top` returns only the first n results, and `$skip` skips the first n results.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`AdminDatasets`) of `AdminDataset` entries. Each entry can report the dataset `id`, `name`, `configuredBy` (the dataset owner), `createdDate`, `description`, `workspaceId` (returned only by this admin listing), whether it `isRefreshable` (true when recently refreshed or configured for automatic refresh in Import mode; false for DirectQuery or LiveConnection regardless of refresh setup), whether `addRowsAPIEnabled`, whether `isEffectiveIdentityRequired` or `isEffectiveIdentityRolesRequired` (row-level security), whether `isOnPremGatewayRequired`, whether `isInPlaceSharingEnabled` (shareable with external users in their own tenant), its `targetStorageMode`, and its `upstreamDataflows`. Which of these properties actually appear depends on the API called, the caller's permissions, and data availability.

## Who can call it and at what scope

This is a tenant-admin operation: the results span every dataset in every workspace across the tenant, not just datasets the caller has access to. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 50 requests per hour or 5 requests per minute, per tenant.
