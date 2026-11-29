---
plane: PowerBI
spotultra_id: "202"
operation_id: Reports_CloneReportInGroup
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 202 — Reports_CloneReportInGroup

## Commonly confused with

### PowerBI 276 — Reports_CloneReport

This clones the identical way, but the source report lives in the caller's own My workspace rather than a named group workspace, and there is no `groupId` in the path.

Choose PowerBI 276 when: the source report lives in your own My workspace.
Choose this operation when: the source report lives in a specific named group workspace.

### PowerBI 203 — Reports_BindToGatewayInGroup

This binds an existing paginated report's data source to an on-premises gateway in a group workspace; it does not create any new report and does not touch which dataset the report is bound to.

Choose PowerBI 203 when: you need to route a group-workspace paginated report's data source through a gateway.
Choose this operation when: you need a new copy of a report.

### PowerBI 277 — Reports_BindToGateway

This binds an existing paginated report's data source to an on-premises gateway for a report in My workspace; it creates no new report.

Choose PowerBI 277 when: you need to route a My-workspace paginated report's data source through a gateway.
Choose this operation when: you need a new copy of a report.

### PowerBI 204 — Reports_TakeOverInGroup

This transfers ownership of an existing paginated report's data sources to the caller; it does not create a copy of the report and has no My-workspace equivalent in this file.

Choose PowerBI 204 when: you need to take over ownership of a group-workspace paginated report's data sources.
Choose this operation when: you need a new copy of a report.

### PowerBI 205 — Reports_UpdateDatasourcesInGroup

This repoints the connection details (server, database) of an existing group-workspace paginated report's data sources; it changes the source report in place rather than producing a copy.

Choose PowerBI 205 when: you need to change the server or database a group-workspace paginated report's data source points to.
Choose this operation when: you need a new copy of a report.

### PowerBI 278 — Reports_UpdateDatasources

This repoints the connection details of an existing My-workspace paginated report's data sources in place; it produces no copy.

Choose PowerBI 278 when: you need to change the server or database a My-workspace paginated report's data source points to.
Choose this operation when: you need a new copy of a report.

### PowerBI 209 — Reports_RebindReportInGroup

This changes which dataset an existing group-workspace report is bound to; it modifies the source report in place and produces no new report object.

Choose PowerBI 209 when: you need an existing group-workspace report to point at a different dataset.
Choose this operation when: you need a new, separate copy of a report.

### PowerBI 281 — Reports_RebindReport

This changes which dataset an existing My-workspace report is bound to in place; it produces no new report.

Choose PowerBI 281 when: you need an existing My-workspace report to point at a different dataset.
Choose this operation when: you need a new, separate copy of a report.

### PowerBI 210 — Reports_UpdateReportContentInGroup

This replaces the visual content of an existing target report in a group workspace using another report as the content source; the target report keeps its own identity and is not a new report.

Choose PowerBI 210 when: you need to overwrite an existing group-workspace report's visuals with another report's content.
Choose this operation when: you need an entirely new report created as a copy.

### PowerBI 282 — Reports_UpdateReportContent

This replaces the visual content of an existing target report in My workspace using another report as the content source; the target report keeps its own identity.

Choose PowerBI 282 when: you need to overwrite an existing My-workspace report's visuals with another report's content.
Choose this operation when: you need an entirely new report created as a copy.
