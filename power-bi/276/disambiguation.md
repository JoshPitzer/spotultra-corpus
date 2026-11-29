---
plane: PowerBI
spotultra_id: "276"
operation_id: Reports_CloneReport
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 276 — Reports_CloneReport

## Commonly confused with

### PowerBI 202 — Reports_CloneReportInGroup

This clones the identical way, but the source report lives in a specific named group workspace rather than the caller's own My workspace, and the path includes a `groupId`. It also supports service principal profile calls, which this My-workspace variant's documentation doesn't mention.

Choose PowerBI 202 when: the source report lives in a specific named group workspace.
Choose this operation when: the source report lives in your own My workspace.

### PowerBI 203 — Reports_BindToGatewayInGroup

This binds an existing paginated report's data source to an on-premises gateway in a group workspace; it creates no new report.

Choose PowerBI 203 when: you need to route a group-workspace paginated report's data source through a gateway.
Choose this operation when: you need a new copy of a My-workspace report.

### PowerBI 277 — Reports_BindToGateway

This binds an existing paginated report's data source to an on-premises gateway for a report in My workspace; it creates no new report and does not change dataset bindings.

Choose PowerBI 277 when: you need to route a My-workspace paginated report's data source through a gateway.
Choose this operation when: you need a new copy of a My-workspace report.

### PowerBI 204 — Reports_TakeOverInGroup

This transfers ownership of an existing group-workspace paginated report's data sources to the caller; it creates no copy and has no My-workspace equivalent in this file.

Choose PowerBI 204 when: you need to take over ownership of a group-workspace paginated report's data sources.
Choose this operation when: you need a new copy of a My-workspace report.

### PowerBI 205 — Reports_UpdateDatasourcesInGroup

This repoints the connection details of an existing group-workspace paginated report's data sources in place; it produces no copy.

Choose PowerBI 205 when: you need to change the server or database a group-workspace paginated report's data source points to.
Choose this operation when: you need a new copy of a My-workspace report.

### PowerBI 278 — Reports_UpdateDatasources

This repoints the connection details of an existing My-workspace paginated report's data sources in place; it produces no copy of the report.

Choose PowerBI 278 when: you need to change the server or database a My-workspace paginated report's data source points to.
Choose this operation when: you need a new copy of a My-workspace report.

### PowerBI 209 — Reports_RebindReportInGroup

This changes which dataset an existing group-workspace report is bound to in place; it produces no new report object.

Choose PowerBI 209 when: you need an existing group-workspace report to point at a different dataset.
Choose this operation when: you need a new, separate copy of a My-workspace report.

### PowerBI 281 — Reports_RebindReport

This changes which dataset an existing My-workspace report is bound to in place; it produces no new report, unlike a clone.

Choose PowerBI 281 when: you need an existing My-workspace report to point at a different dataset without duplicating it.
Choose this operation when: you need a new, separate copy of the report.

### PowerBI 210 — Reports_UpdateReportContentInGroup

This replaces the visual content of an existing target report in a group workspace using another report as the content source; the target report keeps its own identity and is not new.

Choose PowerBI 210 when: you need to overwrite an existing group-workspace report's visuals with another report's content.
Choose this operation when: you need an entirely new report created as a copy of a My-workspace report.

### PowerBI 282 — Reports_UpdateReportContent

This replaces the visual content of an existing target report in My workspace using another report as the content source; the target report's identity and ID stay the same, unlike a clone which creates a new report.

Choose PowerBI 282 when: you need to overwrite an existing My-workspace report's visuals with another report's content.
Choose this operation when: you need an entirely new report created as a copy.
