---
plane: Fabric
spotultra_id: "384"
operation_id: Items_ListItemAccessDetails
capability: user-access/access-details/item
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/users
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 384 — Items_ListItemAccessDetails

## Use this when

- A tenant admin needs to see exactly who has access to one specific report, notebook, or other item in a workspace they don't personally manage.
- A tenant admin is investigating whether a particular user can reshare or write to a specific item, not just view it.
- A tenant admin is auditing which service principals have execute or write permissions on a sensitive item.
- A tenant admin is following up on a support request about who can see or modify a particular item and needs the exact permission set per principal.
- A tenant admin needs to confirm a security group's exact permissions on an item before deciding whether to revoke or adjust them.
