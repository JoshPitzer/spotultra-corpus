---
plane: Fabric
spotultra_id: "568"
operation_id: Items_CreateReport
capability: reports/reports/create
method: POST
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 568 — Items_CreateReport

## 1. Deploying a report from a CI/CD pipeline

A development team keeps report definitions in source control and wants to publish a new report to a target workspace as part of an automated deployment. The pipeline base64-encodes the report's parts and calls this operation with the full definition to create it.

## 2. Promoting a report into a specific folder

A workspace uses folders to organize content by team, and a new report needs to land directly in the "Finance" folder rather than the workspace root. Supplying that folder's ID as `folderId` alongside the definition places the report there on creation.

## 3. Creating a report with a sensitivity label applied immediately

An organization requires that any new report handling regulated data carry a sensitivity label from the moment it's published, not after the fact. Supplying `sensitivityLabelSettings` in the create request applies the label as part of this same call.
