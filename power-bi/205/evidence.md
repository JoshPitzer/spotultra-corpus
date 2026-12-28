---
plane: PowerBI
spotultra_id: "205"
operation_id: Reports_UpdateDatasourcesInGroup
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 205 — Reports_UpdateDatasourcesInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "205"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Updates the data sources of the specified paginated report (RDL) from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources"]["post"].summary`)
Important: both the original data source and the new data source must have the exact same schema. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources"]["post"].description`)
Permissions: the user must be the data source owner; this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources"]["post"].description`)
Required Scope: Reports.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/update-datasources-in-group

Limitations: only supports paginated reports; changing the data source type isn't supported; Open Database Connectivity (ODBC) isn't supported.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources`.
Request body (`UpdateRdlDatasourcesRequest`): `updateDetails` (required, an array of `UpdateRdlDatasourceDetails`, each with `datasourceName` and `connectionDetails` — a `RdlDatasourceConnectionDetails` object with `server` and `database`).
Response: `200 OK` with no body.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the operation was called on paginated reports whose
data source was a Fabric warehouse or a semantic model. For the semantic model only `database` was
sent, with the name of another model of the same workspace. Each call answered 200, PowerBI 211 showed the new
source, and an export of a report on a semantic model held the new model's rows. The stored RDL
kept the old source each time. When that RDL was sent back through Fabric 679, PowerBI 211 showed
the old source again, on both reports tried.
