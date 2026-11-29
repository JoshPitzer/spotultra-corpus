---
plane: Fabric
spotultra_id: "542"
operation_id: Items_CreateOrgAppAudience
capability: apps/org-app-audiences/create
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 542 — Items_CreateOrgAppAudience

## Use this when

- You need to add a brand-new OrgAppAudience to a workspace.
- You want to provision an OrgAppAudience and immediately place it in a specific folder within the workspace.
- You have the audience definition, including the identifier of the existing parent Org App.
- You need a newly created OrgAppAudience to carry a sensitivity label from the moment it exists.
- You're setting up an OrgAppAudience as part of standing up a new workspace or organizational app.
