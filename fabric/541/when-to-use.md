---
plane: Fabric
spotultra_id: "541"
operation_id: Items_ListOrgAppAudiences
capability: apps/org-app-audiences/list
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 541 — Items_ListOrgAppAudiences

## Use this when

- You want to see every OrgAppAudience that exists in a specific workspace.
- You need to inventory a workspace's OrgAppAudiences before deciding which one to open, update, or remove.
- You're browsing a workspace folder (or its subfolders) to find the OrgAppAudiences it contains.
- You want to check whether a workspace has any OrgAppAudiences at all before taking further action.
- You need to page through a large workspace's OrgAppAudiences to build a complete list.
- You want to scope a search to one folder inside a workspace rather than the whole workspace.
