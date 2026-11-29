---
plane: PowerBI
spotultra_id: "35"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataset-dataflow-links
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the links between datasets and the dataflows that feed them, across an entire workspace, identified by its workspace (group) ID. It is a Power BI admin API: it is called by a tenant-level administrator (or a service principal acting in that capacity) to see dataset-to-dataflow dependency relationships across a workspace without needing to be a member of that workspace.

The call accepts the target workspace ID as the only path parameter and returns every dataset-to-dataflow link recorded in that workspace in a single call, rather than the dataset or dataflow metadata itself.

Each link entry identifies one dataset, one dataflow it depends on, and the workspace that dataflow belongs to — giving a workspace-wide view of which datasets rely on which dataflows.

## What it returns or changes

The response is an OData-wrapped collection (`DatasetToDataflowLinksResponse`) whose `value` array holds one `DatasetToDataflowLinkResponse` entry per dataset-to-dataflow link. Each entry carries `datasetObjectId`, `dataflowObjectId`, and `workspaceObjectId`. This is a read-only call: it changes no tenant state. No `$filter`, `$top`, or `$skip` parameters are documented for this operation.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, called under `/admin/`. Results are scoped to the single workspace named by `groupId`, but the caller's authority to read that workspace's dataset-to-dataflow links is tenant-wide: the caller must be a Fabric administrator, or authenticate as a service principal, rather than needing membership or a role in the workspace itself. Delegated permissions are supported. A delegated admin access token must carry the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope; a service principal must not carry any admin-consent-required Power BI permission in the Azure portal.

## Limitations

Maximum 200 requests per hour.
