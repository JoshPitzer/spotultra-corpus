---
plane: PowerBI
spotultra_id: "278"
operation_id: Reports_UpdateDatasources
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 278 — Reports_UpdateDatasources

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "278"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Updates the data sources of the specified paginated report (RDL) from My workspace. (`paths["/v1.0/myorg/reports/{reportId}/Default.UpdateDatasources"]["post"].summary`)
Important: both the original data source and the new data source must have the exact same schema. (`paths["/v1.0/myorg/reports/{reportId}/Default.UpdateDatasources"]["post"].description`)
Required Scope: Reports.ReadWrite.All. (`paths["/v1.0/myorg/reports/{reportId}/Default.UpdateDatasources"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/update-datasources

Permissions: the user must be the data source owner. No service principal profile support is mentioned for this My-workspace variant.
Limitations: only supports paginated reports; changing the data source type isn't supported; Open Database Connectivity (ODBC) isn't supported.
Interface: `POST https://api.powerbi.com/v1.0/myorg/reports/{reportId}/Default.UpdateDatasources`.
Request body (`UpdateRdlDatasourcesRequest`): `updateDetails` (required, an array of `UpdateRdlDatasourceDetails`, each with `datasourceName` and `connectionDetails` — a `RdlDatasourceConnectionDetails` object with `server` and `database`).
Response: `200 OK` with no body.

## Observed individual write scope

An independent registered SpotUltra POST changed the existing named AnalysisServices data source of a separately created paginated report in a named test workspace. Group-scoped inventory and get established report ownership and type. Fresh group data-source reads showed the database changed while the server was retained. The source and destination were matching-schema synthetic one-row models. This is actual write evidence, not an inference from a related GET. The source description refers to My Workspace; scope guidance records this observed additional acceptance with caller-access and fixture limits.

## The stored RDL

That the RDL keeps the old source, and that a later definition update restores it, was seen on
2026-12-28 (UTC) after PowerBI 205, which makes the same change in a named workspace. It was not
repeated through this operation.
