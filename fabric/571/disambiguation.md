---
plane: Fabric
spotultra_id: "571"
operation_id: Items_UpdateReport
capability: reports/reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 571 — Items_UpdateReport

## Commonly confused with

### Fabric 570 — Items_GetReport

This sibling only reads a report's current properties without changing anything.

Choose Fabric 570 when: a report's current display name, description, or other properties need to be viewed, not modified.
Choose this operation when: a report's display name or description needs to change.

### Fabric 567 — Items_ListReports

This sibling lists all reports in a workspace rather than modifying one.

Choose Fabric 567 when: the set of reports in a workspace needs to be discovered.
Choose this operation when: a specific, already-identified report's metadata needs updating.

### Fabric 568 — Items_CreateReport

This sibling creates a NEW report (and requires a full definition payload) rather than modifying an EXISTING one's basic properties.

Choose Fabric 568 when: the report doesn't exist yet and needs to be created with an initial definition.
Choose this operation when: the report already exists and only its display name or description needs to change.

### Fabric 569 — Items_DeleteReport

This sibling removes a report entirely rather than modifying its metadata.

Choose Fabric 569 when: the report should no longer exist in the workspace.
Choose this operation when: the report should keep existing, just with updated display name or description.

### Fabric 572 — Items_GetReportDefinition

This sibling retrieves the definition payload (the report's underlying parts) rather than updating basic metadata — this operation's request body covers only `displayName` and `description`, with no definition field at all.

Choose Fabric 572 when: the report's actual content/definition needs to be read.
Choose this operation when: only the report's display name or description needs to change.

### Fabric 573 — Items_UpdateReportDefinition

This sibling replaces the definition payload (the report's underlying parts) rather than the basic metadata this operation covers; the two operations update entirely different fields with no overlap.

Choose Fabric 573 when: the report's underlying definition content needs to be replaced.
Choose this operation when: only the report's display name or description needs to change, leaving its definition untouched.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists reports in a named group via the classic Power BI API; this Fabric update operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 198 when: the reports in a named Power BI group need to be enumerated via the classic API.
Choose this operation when: an existing Fabric report's display name or description needs to change — this capability exists only on the Fabric plane.

### PowerBI 273 — Reports_GetReports

This sibling lists reports in the caller's My Workspace via the classic Power BI API; this Fabric update operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated via the classic API.
Choose this operation when: an existing Fabric report's display name or description needs to change — this capability exists only on the Fabric plane.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report from a named group via the classic Power BI API rather than updating one.

Choose PowerBI 200 when: an existing report in a named group needs to be removed via the classic API.
Choose this operation when: an existing Fabric report's metadata needs updating, not removal.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic Power BI API rather than updating one.

Choose PowerBI 274 when: an existing report in My Workspace needs to be removed via the classic API.
Choose this operation when: an existing Fabric report's metadata needs updating, not removal.

### PowerBI 201 — Reports_GetReportInGroup

This sibling reads one report's properties from a named group via the classic Power BI API rather than updating a Fabric report's metadata.

Choose PowerBI 201 when: a report's properties in a named group need to be read via the classic API.
Choose this operation when: an existing Fabric report's display name or description needs updating.

### PowerBI 275 — Reports_GetReport

This sibling reads one report's properties from the caller's My Workspace via the classic Power BI API rather than updating a Fabric report's metadata.

Choose PowerBI 275 when: a report's properties in My Workspace need to be read via the classic API.
Choose this operation when: an existing Fabric report's display name or description needs updating.
