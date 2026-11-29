---
plane: PowerBI
spotultra_id: "85"
operation_id: Dashboards_GetDashboard
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 85 — Dashboards_GetDashboard

## 1. Fetching a dashboard's embed URL

A user needs the `embedUrl` for one specific personal dashboard to place it in an internal page. This operation returns that dashboard's details, including the embed URL, given its ID.

## 2. Confirming a dashboard's current name

Before referencing a dashboard elsewhere, a user wants to confirm its exact current `displayName`. This operation returns the up-to-date details for that single dashboard.

## 3. Checking a dashboard's read-only status

A user wants to know whether a specific dashboard in their My workspace is editable or read-only before attempting changes to its content. This operation returns the `isReadOnly` flag along with the rest of the dashboard's details.
