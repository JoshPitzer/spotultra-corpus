---
plane: Fabric
spotultra_id: "385"
operation_id: Items_ListKQLDashboards
capability: kql/kql-dashboard/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 385 — Items_ListKQLDashboards

## Use this when

- You want to see every KQL dashboard that exists in a workspace.
- You need to find a KQL dashboard's ID before you can retrieve or change it.
- You're building an inventory or catalog of the real-time dashboards available in a workspace.
- You want to check whether a particular KQL dashboard already exists in a workspace before creating a new one.
- You need to list the KQL dashboards inside one specific folder, or across a folder and its subfolders.
- You're auditing a workspace to see how many KQL dashboards it holds and what they're named or tagged.
