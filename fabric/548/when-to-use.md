---
plane: Fabric
spotultra_id: "548"
operation_id: Items_ListOrgApps
capability: apps/org-apps/list
method: GET
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 548 — Items_ListOrgApps

## Use this when

- You want to see every OrgApp that currently exists in a specific workspace.
- You need to build an inventory of the OrgApps a workspace contains, including their IDs, display names, and descriptions, before doing anything else with them.
- You want to check whether a workspace's nested folders contain OrgApps, not just its top level.
- You want to narrow a listing to the OrgApps inside one particular folder within a workspace, using that folder's ID.
- You're paging through a large workspace's OrgApp inventory and need to continue an in-progress listing using a continuation token.
- You want to confirm an OrgApp's OneLake root path or its applied sensitivity label and tags without already knowing its item ID.
