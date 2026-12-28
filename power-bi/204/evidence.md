---
plane: PowerBI
spotultra_id: "204"
operation_id: Reports_TakeOverInGroup
capability: reports/report-lineage/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 204 — Reports_TakeOverInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "204"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Transfers ownership of the data sources for the specified paginated report (RDL) to the current authorized user. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver"]["post"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver"]["post"].description`)
Required Scope: Report.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver"]["post"].description`)
Limitations: only supports paginated reports. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/take-over-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver`. No request body.
Response: `200 OK` with no body.

## Service behaviour

Fabric's job scheduler has no job and no schedule for a paginated report: its operations answered 404
`ItemNotFound` for one (`tools/rulings/value-source-rulings.json`, ruling
`RR-FABRIC-372-JOB-SCHEDULE-ITEM-TYPES`).
