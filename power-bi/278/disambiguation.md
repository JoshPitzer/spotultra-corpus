---
plane: PowerBI
spotultra_id: "278"
operation_id: Reports_UpdateDatasources
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 278 — Reports_UpdateDatasources

## Commonly confused with

### PowerBI 205 — Reports_UpdateDatasourcesInGroup

This updates the identical set of connection details for a paginated report's data sources, but for a report in a specific named group workspace rather than the caller's own My workspace, and it can additionally be called by a service principal profile.

Choose PowerBI 205 when: the paginated report lives in a specific named group workspace.
Choose this operation when: the paginated report lives in your own My workspace.

### PowerBI 202 — Reports_CloneReportInGroup

This creates a new copy of a group-workspace report; it does not change any existing data source's connection details.

Choose PowerBI 202 when: you need a new copy of a group-workspace report.
Choose this operation when: you need to repoint a My-workspace paginated report's data source connection details.

### PowerBI 276 — Reports_CloneReport

This creates a new copy of a My-workspace report; it does not touch data source connection details.

Choose PowerBI 276 when: you need a new copy of a My-workspace report.
Choose this operation when: you need to repoint a My-workspace paginated report's data source connection details.

### PowerBI 203 — Reports_BindToGatewayInGroup

This routes a group-workspace paginated report's data source through a gateway; it does not change the data source's server or database.

Choose PowerBI 203 when: you need to route a group-workspace paginated report's data source through a specific on-premises gateway.
Choose this operation when: you need to change the actual server or database a My-workspace paginated report's data source connects to.

### PowerBI 277 — Reports_BindToGateway

This routes a My-workspace paginated report's data source through a gateway; it is a narrower routing action and does not change the data source's server or database, unlike this operation's repointing of the connection details themselves.

Choose PowerBI 277 when: you need to route a My-workspace paginated report's data source through a specific on-premises gateway.
Choose this operation when: you need to change the actual server or database a My-workspace paginated report's data source connects to.

### PowerBI 204 — Reports_TakeOverInGroup

This transfers ownership of a group-workspace paginated report's data sources to the caller; it does not change any connection detail, and has no My-workspace equivalent in this file.

Choose PowerBI 204 when: you need to become the owner of a group-workspace paginated report's data sources.
Choose this operation when: you need to change the server or database a My-workspace paginated report's data source connects to.

### PowerBI 209 — Reports_RebindReportInGroup

This rebinds a group-workspace report to an entirely different dataset; that is a different target object from this operation's repointing of a paginated report's current data source connection to a new server or database with the same schema.

Choose PowerBI 209 when: you need an existing group-workspace report to point at a different dataset entirely.
Choose this operation when: you need a My-workspace paginated report's current data source to connect to a different server or database with the same schema.

### PowerBI 281 — Reports_RebindReport

This rebinds a My-workspace report to an entirely different dataset; it does not repoint a data source's server or database.

Choose PowerBI 281 when: you need an existing My-workspace report to point at a different dataset entirely.
Choose this operation when: you need a My-workspace paginated report's current data source to connect to a different server or database.

### PowerBI 210 — Reports_UpdateReportContentInGroup

This replaces a group-workspace report's visual content from a source report; it does not touch data source connection details.

Choose PowerBI 210 when: you need to overwrite an existing group-workspace report's visuals with another report's content.
Choose this operation when: you need to change a My-workspace paginated report's data source connection details.

### PowerBI 282 — Reports_UpdateReportContent

This replaces a My-workspace report's visual content from a source report; it does not touch data source connection details.

Choose PowerBI 282 when: you need to overwrite an existing My-workspace report's visuals with another report's content.
Choose this operation when: you need to change a My-workspace paginated report's data source connection details.
