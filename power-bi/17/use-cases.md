---
plane: PowerBI
spotultra_id: "17"
operation_id: Dashboards_GetDashboardsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/list
method: GET
path: /v1.0/myorg/admin/dashboards
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 17 — Dashboards_GetDashboardsAsAdmin

## 1. Building a tenant-wide dashboard inventory

A Fabric administrator needs a complete catalog of every dashboard across all workspaces in the tenant for a governance review. This operation returns the full dashboard list tenant-wide in one call, including each dashboard's workspace ID.

## 2. Auditing dashboard-to-app relationships

An administrator wants to know which dashboards in the organization belong to apps versus which are standalone. Because `appId` is only populated for app-owned dashboards, paging through this tenant-wide list surfaces that distinction across every workspace.

## 3. Reviewing dashboard content alongside the inventory

During a content audit, an administrator wants to see each dashboard's tiles without making a separate call per dashboard. Calling this operation with `$expand=tiles` returns the tenant-wide dashboard list with each dashboard's tiles inlined.
