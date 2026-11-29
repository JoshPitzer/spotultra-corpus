---
plane: Fabric
spotultra_id: "549"
operation_id: Items_CreateOrgApp
capability: apps/org-apps/create
method: POST
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 549 — Items_CreateOrgApp

## Use this when

- You need to add a brand-new OrgApp to a workspace.
- You're standing up an OrgApp and want to place it directly in a specific folder rather than at the workspace root.
- You want to create an OrgApp and load its packaged definition content in the same step, instead of creating it empty first.
- You want a new OrgApp to carry a sensitivity label from the moment it's created.
- You're provisioning an OrgApp as part of a larger setup and need to give it an initial display name and description right away.
