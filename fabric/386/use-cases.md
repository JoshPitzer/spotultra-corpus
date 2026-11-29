---
plane: Fabric
spotultra_id: "386"
operation_id: Items_CreateKQLDashboard
capability: kql/kql-dashboard/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 386 — Items_CreateKQLDashboard

## 1. Standing up a new monitoring dashboard

A team has just connected an Eventhouse and wants a real-time dashboard to monitor incoming telemetry. Creating a KQL dashboard with a descriptive name gives them a place in the workspace to start adding tiles and queries.

## 2. Deploying a ready-made dashboard definition

An analyst has already designed a full KQL dashboard, including its tiles, queries, and pages, and wants to publish it into a workspace in one step rather than building it manually in the UI. Supplying the complete definition on creation produces a fully populated dashboard immediately.

## 3. Organizing a new dashboard into a specific folder

A workspace uses folders to separate dashboards by team or project, and a new dashboard needs to land in the right folder from the start. Specifying the target `folderId` when creating the KQL dashboard places it correctly without a separate move step.
