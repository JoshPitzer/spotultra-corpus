---
plane: Fabric
spotultra_id: "573"
operation_id: Items_UpdateReportDefinition
capability: reports/reports/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 573 — Items_UpdateReportDefinition

## Commonly confused with

### Fabric 572 — Items_GetReportDefinition

This sibling reads the current definition without changing it.

Choose Fabric 572 when: the report's current definition content needs to be retrieved, not changed.
Choose this operation when: the report's definition content needs to be replaced with new content.

### Fabric 571 — Items_UpdateReport

This sibling updates basic metadata/properties (display name, description) rather than the full definition payload; its request body has no `definition` field at all, while this operation's request body has ONLY a `definition` field and nothing else.

Choose Fabric 571 when: only the report's display name or description needs to change.
Choose this operation when: the report's underlying definition content (its parts) needs to be replaced.

### Fabric 567 — Items_ListReports

This sibling lists all reports in a workspace rather than replacing one report's definition.

Choose Fabric 567 when: the set of reports in a workspace needs to be discovered.
Choose this operation when: a specific, already-identified report's definition content needs to be overwritten.

### Fabric 568 — Items_CreateReport

This sibling creates a brand-new report by supplying an initial definition, rather than replacing the definition of a report that already exists.

Choose Fabric 568 when: the report doesn't exist yet and needs to be created with a definition.
Choose this operation when: an existing report's definition needs to be overwritten.

### Fabric 569 — Items_DeleteReport

This sibling deletes a report entirely rather than replacing its definition content.

Choose Fabric 569 when: the report should no longer exist at all.
Choose this operation when: the report should keep existing, just with new definition content.

### Fabric 570 — Items_GetReport

This sibling reads a report's basic properties, not its definition, and does not change anything.

Choose Fabric 570 when: only the report's basic properties need to be viewed.
Choose this operation when: the report's definition content needs to be overwritten.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists reports in a named group via the classic Power BI API; this Fabric update-definition operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 198 when: the reports in a named Power BI group need to be enumerated via the classic API.
Choose this operation when: a Fabric report's definition content needs to be replaced — this capability exists only on the Fabric plane.

### PowerBI 273 — Reports_GetReports

This sibling lists reports in the caller's My Workspace via the classic Power BI API; this Fabric update-definition operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated via the classic API.
Choose this operation when: a Fabric report's definition content needs to be replaced — this capability exists only on the Fabric plane.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report from a named group via the classic Power BI API rather than replacing a Fabric report's definition.

Choose PowerBI 200 when: an existing report in a named group needs to be removed via the classic API.
Choose this operation when: a Fabric report's definition content needs to be replaced.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic Power BI API rather than replacing a Fabric report's definition.

Choose PowerBI 274 when: an existing report in My Workspace needs to be removed via the classic API.
Choose this operation when: a Fabric report's definition content needs to be replaced.

### PowerBI 201 — Reports_GetReportInGroup

This sibling reads a report's basic properties from a named group via the classic Power BI API, not the definition content this operation writes.

Choose PowerBI 201 when: only a report's basic properties in a named group are needed, via the classic API.
Choose this operation when: a Fabric report's full definition content needs to be replaced.

### PowerBI 275 — Reports_GetReport

This sibling reads a report's basic properties from the caller's My Workspace via the classic Power BI API, not the definition content this operation writes.

Choose PowerBI 275 when: only a report's basic properties in My Workspace are needed, via the classic API.
Choose this operation when: a Fabric report's full definition content needs to be replaced.
