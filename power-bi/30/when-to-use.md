---
plane: PowerBI
spotultra_id: "30"
operation_id: Groups_UpdateGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/update
method: PATCH
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 30 — Groups_UpdateGroupAsAdmin

## Use this when

- As a tenant administrator, you need to rename a workspace or change its description, and you already know its workspace ID.
- You need to assign a Log Analytics workspace to a Premium-capacity workspace so its diagnostic logs flow into that Log Analytics resource.
- You need to remove a previously assigned Log Analytics workspace from a workspace, by explicitly clearing the assignment.
- You need to change a Premium-capacity workspace's default dataset storage format between Small and Large.
- You are enforcing a naming standard across the tenant and need to rename workspaces that don't comply, one workspace at a time, as an administrator rather than as a workspace member.
