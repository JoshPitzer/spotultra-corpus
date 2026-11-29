---
plane: Fabric
spotultra_id: "390"
operation_id: Items_GetKQLDashboardDefinition
capability: kql/kql-dashboard/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 390 — Items_GetKQLDashboardDefinition

## 1. Backing up a dashboard's full content

Before making risky changes to a dashboard, a team wants a snapshot of its current tiles, queries, and pages that they can restore from if something goes wrong. Retrieving the KQL dashboard's definition captures the full content as base64-encoded parts that can be stored and reapplied later.

## 2. Copying a dashboard into another workspace

An analyst has built a well-tuned monitoring dashboard in one workspace and wants an identical copy in another. Retrieving the source dashboard's definition provides the exact tiles, queries, and pages needed to recreate it elsewhere.

## 3. Reviewing the queries behind a dashboard's tiles

Someone troubleshooting unexpected numbers on a dashboard wants to see exactly which KQL queries feed each tile. Retrieving the dashboard's definition exposes the underlying JSON structure, including the queries and data sources in use.
