---
plane: Fabric
spotultra_id: "385"
operation_id: Items_ListKQLDashboards
capability: kql/kql-dashboard/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 385 — Items_ListKQLDashboards

## 1. Taking inventory of a workspace's real-time dashboards

A workspace owner wants a complete picture of every KQL dashboard living in their workspace before a quarterly review of Fabric assets. Listing the KQL dashboards returns each one's name, description, and folder placement in a single pass, giving the owner the inventory without opening every item individually.

## 2. Finding a dashboard's ID to act on it next

Someone needs to update or delete a specific KQL dashboard but only knows it by name, not by its ID. Listing the KQL dashboards in the workspace surfaces the `id` field alongside the `displayName`, so the right dashboard can be identified before a follow-up get, update, or delete call.

## 3. Checking for duplicates before creating a new dashboard

A team is about to create a new KQL dashboard but wants to avoid creating a duplicate of one that might already exist under a similar name. Listing the workspace's KQL dashboards first lets them confirm whether a matching dashboard is already there.
