---
plane: PowerBI
spotultra_id: "205"
operation_id: Reports_UpdateDatasourcesInGroup
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 205 — Reports_UpdateDatasourcesInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation repoints the connection details of a paginated (RDL) report's existing data source(s), for a report in a specific named group workspace identified by `groupId` and `reportId`. For each named data source (`datasourceName`), the caller supplies new connection details — a `server` and a `database` — that replace the data source's current connection target. The new data source must have the exact same schema as the original; the operation does not support changing the data source type, and it does not support Open Database Connectivity (ODBC) data sources. Only the live source changes: the report's RDL keeps the old one, and the next definition update (fabric/679) moves the report back to it. For a change that lasts, change the source in the RDL and send that with fabric/679.

The data source can also be a semantic model: `database` then holds the model's name.

This is a repointing of the same named data source's server/database endpoint, not a change to which dataset the report is associated with, not a change in gateway routing, and not the creation of any new report or content.

## What it returns or changes

This is a write operation. It changes the server and database connection details of the named data source(s) already present on the specified paginated report, in place. The request body is `UpdateRdlDatasourcesRequest`: `updateDetails`, an array of `{ datasourceName, connectionDetails: { server, database } }` entries. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single paginated report inside the specific group workspace named by `groupId`. The caller must be the data source owner. This call can also be made by a service principal profile. The required scope is `Reports.ReadWrite.All`.

## Limitations

Only supports paginated reports. Changing the data source type isn't supported. Open Database Connectivity (ODBC) data sources aren't supported. The original and new data source must have the exact same schema.
