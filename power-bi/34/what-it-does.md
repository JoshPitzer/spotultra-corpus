---
plane: PowerBI
spotultra_id: "34"
operation_id: Datasets_GetDatasetsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/datasets
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}/datasets` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of datasets (semantic models) configured inside one specific workspace, identified by its workspace (group) ID. It is a Power BI admin API: it is called by a tenant-level administrator (or a service principal acting in that capacity) to inspect a workspace's datasets without needing to be a member of that workspace. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

The call accepts the target workspace ID as a required path parameter, plus optional OData query parameters — `$filter`, `$top`, `$skip`, and `$expand` — to narrow the returned set, limit the number of results, page through them, or expand related entities such as encryption information inline.

Each dataset entry in the response carries identifying, configuration, and refresh-related metadata, along with the list of dataflows the dataset depends on.

## What it returns or changes

The response is an OData-wrapped collection (`AdminDatasets`) whose `value` array holds one `AdminDataset` entry per dataset in the workspace. Each entry can include `id`, `name`, `configuredBy`, `createdDate`, `ContentProviderType`, `description`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `isInPlaceSharingEnabled`, `addRowsAPIEnabled`, `targetStorageMode`, `webUrl`, `createReportEmbedURL`, `qnaEmbedURL`, `workspaceId`, `upstreamDataflows`, and `queryScaleOutSettings`. The `$expand` parameter can add related entities, such as `encryption` (an object with `id` and `encryptionStatus`), inline into each dataset entry. `$filter` narrows results by an OData condition, `$top` caps the number of datasets returned, and `$skip` skips a number of results for paging. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, called under `/admin/`. Results are scoped to the single workspace named by `groupId`, but the caller's authority to read that workspace is tenant-wide: the caller must be a Fabric administrator, or authenticate as a service principal, rather than needing membership or a role in the workspace itself. Delegated permissions are supported. A delegated admin access token must carry the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope; a service principal must not carry any admin-consent-required Power BI permission in the Azure portal.

## Limitations

Maximum 200 requests per hour.
