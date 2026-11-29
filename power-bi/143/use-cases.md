---
plane: PowerBI
spotultra_id: "143"
operation_id: Dashboards_GetDashboardInGroup
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 143 — Dashboards_GetDashboardInGroup

## 1. Fetching a team dashboard's embed URL

A developer needs the `embedUrl` for one specific dashboard in a shared team workspace to place it in an internal portal. This operation returns that dashboard's details, including the embed URL, given the workspace ID and dashboard ID.

## 2. Confirming a shared dashboard's current name

Before referencing a dashboard elsewhere, someone wants to confirm its exact current `displayName` within a specific group workspace. This operation returns the up-to-date details for that single dashboard.

## 3. Reading dashboard details for an embedded customer app

A multi-tenant embedded app, authenticating as a service principal profile, needs to read one dashboard's details from a specific customer's workspace before rendering it. This operation returns that dashboard's details on the app's behalf.
