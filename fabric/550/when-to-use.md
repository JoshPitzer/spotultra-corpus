---
plane: Fabric
spotultra_id: "550"
operation_id: Items_DeleteOrgApp
capability: apps/org-apps/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 550 — Items_DeleteOrgApp

## Use this when

- You need to permanently remove a specific OrgApp from a workspace.
- An OrgApp is no longer needed and you want it cleaned up so it stops appearing in the workspace's item list.
- You're decommissioning an application and need its OrgApp item removed as part of that teardown.
- You already know the OrgApp's ID (for example, from a prior listing or lookup) and want that exact item gone.
- You're clearing out unused or duplicate OrgApps to free up the workspace's item count.
