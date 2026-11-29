---
plane: PowerBI
spotultra_id: "210"
operation_id: Reports_UpdateReportContentInGroup
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 210 — Reports_UpdateReportContentInGroup

## Commonly confused with

### PowerBI 282 — Reports_UpdateReportContent

This copies content from a source report into a target report the identical way, but the target report lives in the caller's own My workspace rather than a specific named group workspace, and its documentation does not mention service principal profile support.

Choose PowerBI 282 when: the target report lives in your own My workspace.
Choose this operation when: the target report lives in a specific named group workspace.

### PowerBI 202 — Reports_CloneReportInGroup

This creates an entirely new report as a copy of a source report; it does not overwrite the content of an already-existing target report.

Choose PowerBI 202 when: you need a brand-new report created as a copy.
Choose this operation when: you need to overwrite an existing group-workspace report's content with another report's content, keeping the target's own ID.

### PowerBI 276 — Reports_CloneReport

This creates an entirely new report as a copy of a My-workspace report; it produces a new report object rather than overwriting an existing one.

Choose PowerBI 276 when: you need a brand-new report created as a copy.
Choose this operation when: you need to overwrite an existing group-workspace report's content in place.

### PowerBI 203 — Reports_BindToGatewayInGroup

This binds a group-workspace paginated report's data source to a gateway; it does not touch a report's visual content.

Choose PowerBI 203 when: you need to route a paginated report's data source through a gateway.
Choose this operation when: you need to overwrite a group-workspace report's visual content from another report.

### PowerBI 277 — Reports_BindToGateway

This binds a My-workspace paginated report's data source to a gateway; it does not touch a report's visual content.

Choose PowerBI 277 when: you need to route a My-workspace paginated report's data source through a gateway.
Choose this operation when: you need to overwrite a group-workspace report's visual content from another report.

### PowerBI 204 — Reports_TakeOverInGroup

This transfers ownership of a group-workspace paginated report's data sources to the caller; it does not touch a report's visual content, and has no My-workspace equivalent in this file.

Choose PowerBI 204 when: you need to become the owner of a paginated report's data sources.
Choose this operation when: you need to overwrite a group-workspace report's visual content from another report.

### PowerBI 205 — Reports_UpdateDatasourcesInGroup

This repoints a group-workspace paginated report's data source connection details (server, database); it does not touch a report's visual content.

Choose PowerBI 205 when: you need to change the server or database a paginated report's data source connects to.
Choose this operation when: you need to overwrite a group-workspace report's visual content from another report.

### PowerBI 278 — Reports_UpdateDatasources

This repoints a My-workspace paginated report's data source connection details; it does not touch a report's visual content.

Choose PowerBI 278 when: you need to change the server or database a My-workspace paginated report's data source connects to.
Choose this operation when: you need to overwrite a group-workspace report's visual content from another report.

### PowerBI 209 — Reports_RebindReportInGroup

This changes which dataset a group-workspace report is bound to; it does not touch the report's visual content, unlike this operation which copies visuals from a source report but leaves the dataset binding it inherits from that content.

Choose PowerBI 209 when: you need an existing group-workspace report to point at a different dataset without changing its visuals.
Choose this operation when: you need an existing group-workspace report's visual content replaced from a source report.

### PowerBI 281 — Reports_RebindReport

This changes which dataset a My-workspace report is bound to; it does not replace a report's visual content.

Choose PowerBI 281 when: you need an existing My-workspace report to point at a different dataset without changing its visuals.
Choose this operation when: you need an existing group-workspace report's visual content replaced from a source report.
