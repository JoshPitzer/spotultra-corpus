---
plane: PowerBI
spotultra_id: "209"
operation_id: Reports_RebindReportInGroup
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 209 — Reports_RebindReportInGroup

## Commonly confused with

### PowerBI 281 — Reports_RebindReport

This rebinds the identical way, to an entirely different dataset, but for a report in the caller's own My workspace rather than a specific named group workspace, and its documentation does not mention service principal profile support or a paginated-report limitation.

Choose PowerBI 281 when: the report lives in your own My workspace.
Choose this operation when: the report lives in a specific named group workspace.

### PowerBI 202 — Reports_CloneReportInGroup

This creates a brand-new copy of a group-workspace report; it does not change the dataset binding of an existing report in place.

Choose PowerBI 202 when: you need a new, separate copy of a report.
Choose this operation when: you need an existing group-workspace report to point at a different dataset.

### PowerBI 276 — Reports_CloneReport

This creates a brand-new copy of a My-workspace report; it does not rebind an existing report in place.

Choose PowerBI 276 when: you need a new, separate copy of a My-workspace report.
Choose this operation when: you need an existing group-workspace report to point at a different dataset.

### PowerBI 203 — Reports_BindToGatewayInGroup

This routes a group-workspace paginated report's data source through a gateway; it does not change which dataset a report is bound to and does not apply to non-paginated reports.

Choose PowerBI 203 when: you need to route a paginated report's data source through a gateway.
Choose this operation when: you need an existing group-workspace report to point at a different dataset.

### PowerBI 277 — Reports_BindToGateway

This routes a My-workspace paginated report's data source through a gateway; it does not change dataset bindings.

Choose PowerBI 277 when: you need to route a My-workspace paginated report's data source through a gateway.
Choose this operation when: you need an existing group-workspace report to point at a different dataset.

### PowerBI 204 — Reports_TakeOverInGroup

This transfers ownership of a group-workspace paginated report's data sources to the caller; it does not change which dataset a report is bound to, and has no My-workspace equivalent in this file.

Choose PowerBI 204 when: you need to become the owner of a paginated report's data sources.
Choose this operation when: you need an existing group-workspace report to point at a different dataset.

### PowerBI 205 — Reports_UpdateDatasourcesInGroup

This repoints the current data source's server and database connection details for a group-workspace paginated report; the underlying dataset relationship for the report stays the same, unlike this operation's switch to an entirely different dataset.

Choose PowerBI 205 when: you need a paginated report's current data source to connect to a different server or database with the same schema.
Choose this operation when: you need an existing group-workspace report to point at a different dataset entirely.

### PowerBI 278 — Reports_UpdateDatasources

This repoints a My-workspace paginated report's current data source connection details; it does not switch the report to a different dataset.

Choose PowerBI 278 when: you need a My-workspace paginated report's current data source to connect to a different server or database.
Choose this operation when: you need an existing group-workspace report to point at a different dataset entirely.

### PowerBI 210 — Reports_UpdateReportContentInGroup

This replaces a group-workspace report's visual content using another report as the source; it does not change which dataset the target report is bound to.

Choose PowerBI 210 when: you need to overwrite an existing group-workspace report's visuals with another report's content.
Choose this operation when: you need an existing group-workspace report to point at a different dataset, without touching its visual content.

### PowerBI 282 — Reports_UpdateReportContent

This replaces a My-workspace report's visual content using another report as the source; it does not change dataset bindings.

Choose PowerBI 282 when: you need to overwrite an existing My-workspace report's visuals with another report's content.
Choose this operation when: you need an existing group-workspace report to point at a different dataset.
