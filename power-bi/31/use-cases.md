---
plane: PowerBI
spotultra_id: "31"
operation_id: Dashboards_GetDashboardsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dashboards
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

## 1. Auditing a workspace's dashboard inventory

A tenant administrator has been asked which dashboards live in a particular workspace ahead of a governance review. Rather than requesting access to the workspace, the admin calls this operation with the workspace ID and gets back every dashboard's name, ID, and read-only status directly.

## 2. Checking whether workspace dashboards belong to a published app

An administrator is investigating whether dashboards in a workspace have been published as part of a Power BI app. Because each dashboard entry includes an `appId` when applicable, the admin can identify app-linked dashboards without contacting the workspace owner.

## 3. Collecting dashboard tile layouts for a content inventory

As part of building a tenant-wide content catalog, an administrator needs the tiles that make up each dashboard in a workspace, including tile titles and the reports or datasets each tile is built from. This operation returns that tile detail alongside each dashboard record.
