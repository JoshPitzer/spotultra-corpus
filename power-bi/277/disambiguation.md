---
plane: PowerBI
spotultra_id: "277"
operation_id: Reports_BindToGateway
capability: reports/report-lineage/bind-to-gateway
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 277 — Reports_BindToGateway

## Commonly confused with

### PowerBI 203 — Reports_BindToGatewayInGroup

This binds the identical way, but the report lives in a specific named group workspace rather than the caller's own My workspace, and it uses a different required delegated scope (Workspace.Read.All or Workspace.ReadWrite.All rather than Report.ReadWrite.All or Report.Read.All).

Choose PowerBI 203 when: the paginated report lives in a specific named group workspace.
Choose this operation when: the paginated report lives in your own My workspace.

### PowerBI 202 — Reports_CloneReportInGroup

This creates an entirely new report as a copy of a group-workspace report; it does not bind any data source to a gateway.

Choose PowerBI 202 when: you need a new copy of a group-workspace report.
Choose this operation when: you need to route a My-workspace paginated report's data source through a gateway.

### PowerBI 276 — Reports_CloneReport

This creates an entirely new report as a copy of a My-workspace report; it does not touch gateway bindings.

Choose PowerBI 276 when: you need a new copy of a My-workspace report.
Choose this operation when: you need to route a My-workspace paginated report's data source through a gateway.

### PowerBI 204 — Reports_TakeOverInGroup

This transfers ownership of a group-workspace paginated report's data sources to the caller; it does not bind anything to a gateway, and has no My-workspace equivalent in this file.

Choose PowerBI 204 when: you need to take over ownership of a group-workspace paginated report's data sources.
Choose this operation when: you need to bind a My-workspace paginated report's data source to a gateway.

### PowerBI 205 — Reports_UpdateDatasourcesInGroup

This changes a group-workspace paginated report data source's actual connection details (server, database); it is a broader change to the data source's identity, not a gateway routing change.

Choose PowerBI 205 when: you need to repoint a group-workspace paginated report's data source to a different server or database.
Choose this operation when: you need to route a My-workspace paginated report's data source through a gateway.

### PowerBI 278 — Reports_UpdateDatasources

This changes a My-workspace paginated report data source's connection details (server, database); it requires the old and new data source to share the exact same schema and is a different kind of change than gateway binding.

Choose PowerBI 278 when: you need to repoint a My-workspace paginated report's data source to a different server or database.
Choose this operation when: you need to route an existing data source through a specific gateway without changing its server or database.

### PowerBI 209 — Reports_RebindReportInGroup

This changes which dataset a group-workspace report is bound to; it does not involve a gateway and does not apply to paginated reports.

Choose PowerBI 209 when: you need an existing group-workspace report to point at a different dataset.
Choose this operation when: you need to bind a My-workspace paginated report's data source to a gateway.

### PowerBI 281 — Reports_RebindReport

This changes which dataset a My-workspace report is bound to; it does not involve a gateway.

Choose PowerBI 281 when: you need an existing My-workspace report to point at a different dataset.
Choose this operation when: you need to bind a My-workspace paginated report's data source to a gateway.

### PowerBI 210 — Reports_UpdateReportContentInGroup

This replaces a group-workspace report's visual content using another report as the source; it does not touch data sources or gateways.

Choose PowerBI 210 when: you need to overwrite an existing group-workspace report's visuals with another report's content.
Choose this operation when: you need to bind a My-workspace paginated report's data source to a gateway.

### PowerBI 282 — Reports_UpdateReportContent

This replaces a My-workspace report's visual content using another report as the source; it does not touch data sources or gateways.

Choose PowerBI 282 when: you need to overwrite an existing My-workspace report's visuals with another report's content.
Choose this operation when: you need to bind a My-workspace paginated report's data source to a gateway.
