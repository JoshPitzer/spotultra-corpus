---
plane: Fabric
spotultra_id: "568"
operation_id: Items_CreateReport
capability: reports/reports/create
method: POST
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 568 — Items_CreateReport

## Use this when

- You already have a complete report definition (its parts, such as report.json and definition.pbir, base64-encoded) ready to publish as a new item in a Fabric workspace.
- You're programmatically deploying a report as part of a CI/CD or content-promotion pipeline, and have the full definition payload prepared in advance.
- You need the new report placed in a specific folder within the workspace, rather than at the workspace root.
- You need a sensitivity label applied to the report at the moment it's created.
- You have contributor access to the target workspace and the appropriate Fabric license to create report items.
