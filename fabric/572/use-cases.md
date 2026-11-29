---
plane: Fabric
spotultra_id: "572"
operation_id: Items_GetReportDefinition
capability: reports/reports/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 572 — Items_GetReportDefinition

## 1. Backing up a report's definition before a risky change

Before making a major change to a report, a developer wants to save its current definition as a backup. Calling this operation retrieves the full set of definition parts so they can be stored externally.

## 2. Copying a report's structure into version control

A team wants to track a report's underlying `report.json` and `definition.pbir` content in a source-control repository. This operation returns those parts so they can be decoded and committed.

## 3. Diffing a report's content between two points in time

A tool needs to detect what changed in a report's structure since a previous snapshot. Retrieving the current definition via this operation provides the content to compare against the earlier version.
