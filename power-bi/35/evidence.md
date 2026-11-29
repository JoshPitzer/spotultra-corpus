---
plane: PowerBI
spotultra_id: "35"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataset-dataflow-links
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` — the operation located by `"x-spotultra-spotultra-id": "35"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` (spec record)

"Returns a list of upstream dataflows for datasets from the specified workspace." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows"]["get"].description`)
"When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/datasets-get-dataset-to-dataflows-links-in-group-as-admin

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows` — `groupId` (workspace ID) is the only path parameter; no `$filter`/`$top`/`$skip` parameters are documented for this operation.
Response schema `DatasetToDataflowLinksResponse` wraps a `value` array of `DatasetToDataflowLinkResponse` objects, each carrying `datasetObjectId`, `dataflowObjectId`, and `workspaceObjectId` — a single dataset-to-dataflow link record per entry, rather than the full dataset or dataflow metadata.
