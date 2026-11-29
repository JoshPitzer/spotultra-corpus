---
plane: PowerBI
spotultra_id: "204"
operation_id: Reports_TakeOverInGroup
capability: reports/report-lineage/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 204 — Reports_TakeOverInGroup

## Commonly confused with

### PowerBI 202 — Reports_CloneReportInGroup

This creates a new copy of a group-workspace report rather than transferring ownership of an existing report's data sources.

Choose PowerBI 202 when: you need a new copy of a report in a group workspace.
Choose this operation when: you need to transfer ownership of a paginated report's data sources to yourself.

### PowerBI 276 — Reports_CloneReport

This creates a new copy of a My-workspace report rather than transferring ownership of anything.

Choose PowerBI 276 when: you need a new copy of a My-workspace report.
Choose this operation when: you need to transfer ownership of a group-workspace paginated report's data sources to yourself.

### PowerBI 203 — Reports_BindToGatewayInGroup

This binds an existing group-workspace paginated report's data source to a gateway; it does not transfer ownership of the data sources.

Choose PowerBI 203 when: you need to route a group-workspace paginated report's data source through a gateway.
Choose this operation when: you need to become the owner of a paginated report's data sources.

### PowerBI 277 — Reports_BindToGateway

This binds a My-workspace paginated report's data source to a gateway; it does not transfer ownership.

Choose PowerBI 277 when: you need to route a My-workspace paginated report's data source through a gateway.
Choose this operation when: you need to become the owner of a group-workspace paginated report's data sources.

### PowerBI 205 — Reports_UpdateDatasourcesInGroup

This repoints a group-workspace paginated report's data source connection details (server, database); it doesn't change who owns the data source, only where it connects.

Choose PowerBI 205 when: you need to change the server or database a paginated report's data source points to.
Choose this operation when: you need to transfer ownership of a paginated report's data sources without changing their connection details.

### PowerBI 278 — Reports_UpdateDatasources

This repoints a My-workspace paginated report's data source connection details; it doesn't change ownership.

Choose PowerBI 278 when: you need to change the server or database a My-workspace paginated report's data source points to.
Choose this operation when: you need to transfer ownership of a group-workspace paginated report's data sources.

### PowerBI 209 — Reports_RebindReportInGroup

This changes which dataset a group-workspace report is bound to; it doesn't transfer ownership of data sources and doesn't apply to paginated reports.

Choose PowerBI 209 when: you need an existing group-workspace report to point at a different dataset.
Choose this operation when: you need to become the owner of a paginated report's data sources.

### PowerBI 281 — Reports_RebindReport

This changes which dataset a My-workspace report is bound to; it doesn't transfer ownership.

Choose PowerBI 281 when: you need an existing My-workspace report to point at a different dataset.
Choose this operation when: you need to become the owner of a group-workspace paginated report's data sources.

### PowerBI 210 — Reports_UpdateReportContentInGroup

This replaces a group-workspace report's visual content from a source report; it doesn't transfer ownership of any data source.

Choose PowerBI 210 when: you need to overwrite an existing group-workspace report's visuals with another report's content.
Choose this operation when: you need to become the owner of a paginated report's data sources.

### PowerBI 282 — Reports_UpdateReportContent

This replaces a My-workspace report's visual content from a source report; it doesn't transfer ownership of anything.

Choose PowerBI 282 when: you need to overwrite an existing My-workspace report's visuals with another report's content.
Choose this operation when: you need to become the owner of a group-workspace paginated report's data sources.
