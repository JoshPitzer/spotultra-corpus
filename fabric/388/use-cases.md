---
plane: Fabric
spotultra_id: "388"
operation_id: Items_GetKQLDashboard
capability: kql/kql-dashboard/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 388 — Items_GetKQLDashboard

## 1. Confirming a dashboard's current details

Someone has a KQL dashboard's ID from an earlier listing and wants to double-check its exact name and description before referencing it elsewhere. Getting the dashboard by ID returns its up-to-date properties directly.

## 2. Verifying a change took effect

After creating or updating a KQL dashboard, a caller wants to confirm the change was applied correctly. Getting the dashboard by ID returns its current state, showing the display name, description, and other properties as they stand now.

## 3. Checking a dashboard's folder or sensitivity label

A compliance reviewer wants to know which folder a particular dashboard lives in and whether a sensitivity label is applied to it. Getting the dashboard by ID surfaces the `folderId` and `sensitivityLabel` fields directly.
