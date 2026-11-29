---
plane: PowerBI
spotultra_id: "201"
operation_id: Reports_GetReportInGroup
capability: reports/reports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 201 — Reports_GetReportInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports/{reportId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the properties of exactly one report, identified by both its group (workspace) ID and its own report ID, using the classic Power BI REST API. It is a targeted lookup against a report already known to exist in a specific named group, rather than a way to discover which reports a group contains.

## What it returns or changes

This is a read-only operation; it changes no tenant state. On success (200 OK) it returns a `Report` object with fields such as `id`, `name`, `datasetId`, `webUrl`, `embedUrl`, `description`, and `reportType`, with the exact subset depending on caller permissions and available data.

## Who can call it and at what scope

The result is scoped to the single report identified by `reportId` within the group identified by `groupId`; reports in other groups are not reachable through this call. This API call can be made by a service principal profile. The required scope is `Report.ReadWrite.All` or `Report.Read.All`.

## Limitations

None stated beyond what is documented for the general report data model — paginated reports (RDL) have no dataset, as noted for the related listing operations in this same API family.
