---
plane: PowerBI
spotultra_id: "278"
operation_id: Reports_UpdateDatasources
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 278 — Reports_UpdateDatasources

## Operation

POST `/v1.0/myorg/reports/{reportId}/Default.UpdateDatasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation repoints the connection details of a paginated (RDL) report's existing data source(s), for an accessible report identified by `reportId`. For each named data source (`datasourceName`), the caller supplies new connection details — a `server` and a `database` — that replace the data source's current connection target. The new data source must have the exact same schema as the original; the operation does not support changing the data source type, and it does not support Open Database Connectivity (ODBC) data sources. Only the live source changes: the report's RDL keeps the old one, and the next definition update (fabric/679) moves the report back to it. For a change that lasts, change the source in the RDL and send that with fabric/679.

This is a repointing of the same named data source's server/database endpoint, not a change to which dataset the report is associated with, not a change in gateway routing, and not the creation of any new report or content.

## What it returns or changes

This is a write operation. It changes the server and database connection details of the named data source(s) already present on the selected paginated report, in place. The request body is `UpdateRdlDatasourcesRequest`: `updateDetails`, an array of `{ datasourceName, connectionDetails: { server, database } }` entries. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to the paginated report identified by report ID; the request does not take a workspace ID. Although the source describes My Workspace, an independent actual write changed an AnalysisServices data source on a caller-owned report whose named-workspace ownership was verified separately. This observed acceptance does not establish access to arbitrary workspaces or other data-source types. Use PowerBI 205 when the request should address the report within an explicit workspace. The caller must be the data source owner. The documentation does not state service principal profile support for this My-workspace variant. The required scope is `Reports.ReadWrite.All`.

## Limitations

Only supports paginated reports. Changing the data source type isn't supported. Open Database Connectivity (ODBC) data sources aren't supported. The original and new data source must have the exact same schema.
