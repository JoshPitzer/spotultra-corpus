---
plane: Fabric
spotultra_id: "572"
operation_id: Items_GetReportDefinition
capability: reports/reports/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 572 — Items_GetReportDefinition

## Commonly confused with

### Fabric 570 — Items_GetReport

This sibling retrieves the report's basic properties/metadata (name, description, sensitivity label, etc.) rather than its full definition payload.

Choose Fabric 570 when: only the report's basic item-level properties are needed, not its underlying content.
Choose this operation when: the report's actual definition content (its parts, such as report.json and definition.pbir) is needed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling writes a new definition rather than reading the current one.

Choose Fabric 573 when: the report's definition needs to be replaced with new content.
Choose this operation when: the report's current definition needs to be read, not changed.

### Fabric 567 — Items_ListReports

This sibling lists all reports in a workspace rather than retrieving one report's definition.

Choose Fabric 567 when: the set of reports in a workspace needs to be discovered.
Choose this operation when: a specific, already-identified report's definition content needs to be retrieved.

### Fabric 568 — Items_CreateReport

This sibling creates a new report by supplying an initial definition, rather than retrieving the definition of a report that already exists.

Choose Fabric 568 when: a report doesn't exist yet and needs to be created with a definition.
Choose this operation when: an existing report's current definition needs to be read.

### Fabric 569 — Items_DeleteReport

This sibling deletes a report rather than reading its definition.

Choose Fabric 569 when: the report needs to be removed entirely.
Choose this operation when: the report's definition content needs to be retrieved, not the report removed.

### Fabric 571 — Items_UpdateReport

This sibling updates basic metadata (display name, description) rather than reading the definition; the two operations act on entirely different fields with no overlap.

Choose Fabric 571 when: only the report's display name or description needs to change.
Choose this operation when: the report's underlying definition content needs to be read.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists reports in a named group via the classic Power BI API; this Fabric get-definition operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 198 when: the reports in a named Power BI group need to be enumerated via the classic API.
Choose this operation when: a Fabric report's full definition content needs to be retrieved — this capability exists only on the Fabric plane.

### PowerBI 273 — Reports_GetReports

This sibling lists reports in the caller's My Workspace via the classic Power BI API; this Fabric get-definition operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated via the classic API.
Choose this operation when: a Fabric report's full definition content needs to be retrieved — this capability exists only on the Fabric plane.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report from a named group via the classic Power BI API rather than reading a Fabric report's definition.

Choose PowerBI 200 when: an existing report in a named group needs to be removed via the classic API.
Choose this operation when: a Fabric report's definition content needs to be retrieved.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic Power BI API rather than reading a Fabric report's definition.

Choose PowerBI 274 when: an existing report in My Workspace needs to be removed via the classic API.
Choose this operation when: a Fabric report's definition content needs to be retrieved.

### PowerBI 201 — Reports_GetReportInGroup

This sibling reads a report's basic properties from a named group via the classic Power BI API, not the definition content this operation returns.

Choose PowerBI 201 when: only a report's basic properties in a named group are needed, via the classic API.
Choose this operation when: a Fabric report's full definition content is needed.

### PowerBI 275 — Reports_GetReport

This sibling reads a report's basic properties from the caller's My Workspace via the classic Power BI API, not the definition content this operation returns.

Choose PowerBI 275 when: only a report's basic properties in My Workspace are needed, via the classic API.
Choose this operation when: a Fabric report's full definition content is needed.
