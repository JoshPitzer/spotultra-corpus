---
plane: PowerBI
spotultra_id: "198"
operation_id: Reports_GetReportsInGroup
capability: reports/reports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 198 — Reports_GetReportsInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of the reports that exist in a specified Power BI workspace (referred to in the URI as a "group"), using the classic Power BI REST API rather than the Fabric item API. The caller supplies the workspace's ID as `groupId`, and the service returns the reports found in that workspace.

Because paginated reports (RDL reports) don't have an associated dataset, the `datasetId` field is not shown for those reports in the response. The operation returns a subset of possible report fields — such as `id`, `name`, `datasetId`, `webUrl`, `embedUrl`, `description`, `reportType`, and `format` — with the exact subset depending on caller permissions and the data available for each report.

## What it returns or changes

This is a read-only operation; it changes no tenant state. On success (200 OK) it returns a `Reports` object: an OData-wrapped `value` array of `Report` items belonging to the specified workspace.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `groupId`; reports in other workspaces or in the caller's My Workspace are not returned. This API call can be made by a service principal profile. The required scope is `Report.ReadWrite.All` or `Report.Read.All`.

## Limitations

None stated beyond the note that paginated reports (RDL) do not carry a `datasetId` value in the response, since they have no associated dataset.
