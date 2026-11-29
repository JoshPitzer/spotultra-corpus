---
plane: PowerBI
spotultra_id: "34"
operation_id: Datasets_GetDatasetsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/datasets
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` — the operation located by `"x-spotultra-spotultra-id": "34"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` (spec record)

"Returns a list of datasets from the specified workspace." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].description`)
"When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].description`)
Request: `GET https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/datasets`, with optional `$filter`, `$top`, `$skip`, and `$expand` query parameters ("Expands related entities inline" (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets"]["get"].parameters[4].description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/datasets-get-datasets-in-group-as-admin

Response schema `AdminDatasets` wraps a `value` array of `AdminDataset` objects, each carrying fields such as `id`, `name`, `configuredBy`, `createdDate`, `ContentProviderType`, `description`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `isInPlaceSharingEnabled`, `addRowsAPIEnabled`, `targetStorageMode`, `webUrl`, `createReportEmbedURL`, `qnaEmbedURL`, `workspaceId`, `upstreamDataflows` (list of dataflows the dataset depends on), and `queryScaleOutSettings`.
An example shows `$expand=encryption` (optional string query parameter) adding an `encryption` object with `id` and `encryptionStatus` to each dataset entry; the contract carries only `Encryption.EncryptionStatus`, an optional string enum.
The `users` property on the dataset object is documented as "(Empty value)" and slated for removal; the documentation points instead to the dedicated Get Dataset Users as Admin call for that information.
