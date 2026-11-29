---
plane: Fabric
spotultra_id: "572"
operation_id: Items_GetReportDefinition
capability: reports/reports/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 572 — Items_GetReportDefinition

## Use this when

- You need the actual underlying content of a report — its parts such as report.json and definition.pbir — not just its name or description.
- You're exporting a report's definition so it can be version-controlled, backed up, or copied to another workspace.
- You're building a tool that inspects or diffs a report's structure and needs the raw definition parts to work with.
- You have read-and-write permissions on the report and it doesn't carry an encrypted sensitivity label that would block this call.
- You're prepared to poll for completion if the service returns 202 Accepted while the definition is retrieved.
