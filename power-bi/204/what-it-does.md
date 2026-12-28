---
plane: PowerBI
spotultra_id: "204"
operation_id: Reports_TakeOverInGroup
capability: reports/report-lineage/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: what-it-does
note: Changes only who owns the report's data sources. Fabric's job scheduler takes no paginated report: tell the person if they expect a scheduled refresh to be repaired.
---

# PowerBI 204 — Reports_TakeOverInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation transfers ownership of the data sources belonging to a paginated (RDL) report, identified by `reportId` within the group workspace identified by `groupId`, to the user currently authorized to call the API. It applies only to paginated reports (RDL); the spec and documentation state no equivalent for the non-paginated Power BI report type. The call takes no request body — the effect is simply that the calling identity becomes the owner of the report's data sources.

This does not create a copy of the report, does not change which dataset or data source connection the report points to, and does not touch any gateway binding — it only changes who owns the underlying data source credentials/connections for that paginated report.

## What it returns or changes

This is a write operation. It changes the ownership record of the data sources tied to the named paginated report so that the calling user becomes the owner. No request body is sent. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single paginated report inside the specific group workspace named by `groupId`. This call can be made by a service principal profile. The required scope is `Report.ReadWrite.All`.

## Limitations

Only supports paginated reports.
