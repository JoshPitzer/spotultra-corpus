---
plane: Fabric
spotultra_id: "573"
operation_id: Items_UpdateReportDefinition
capability: reports/reports/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 573 — Items_UpdateReportDefinition

## Use this when

- You need to replace an existing report's underlying content — its parts such as report.json and definition.pbir — with a new version.
- You're pushing an updated report design from a development environment or source control into a live workspace.
- You want the report's item metadata refreshed from a `.platform` file included in the new definition, by setting `updateMetadata` to true.
- You need to overwrite a report's content while keeping its sensitivity label exactly as it was.
- You have read-and-write permissions on the report and are prepared to poll for completion if the service returns 202 Accepted.
