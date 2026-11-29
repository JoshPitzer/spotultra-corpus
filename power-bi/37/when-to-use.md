---
plane: PowerBI
spotultra_id: "37"
operation_id: Groups_RestoreDeletedGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/restore
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/restore
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

## Use this when

- As a tenant administrator, a workspace was deleted by mistake and needs to be brought back, and you already know its workspace ID.
- You need to reassign ownership of a restored workspace to a specific person by supplying their email address at restore time.
- You want the restored workspace to carry a new or corrected name rather than keeping its previous name.
- You are cleaning up after an accidental bulk deletion and need to restore specific workspaces one at a time by ID, on behalf of a designated owner.
- You have identified a deleted workspace (for example through a tenant-wide deleted-workspace review) and have decided it should be reinstated.
- The person names the new owner by email address or sign-in name. Fabric 574 restores the same workspace but takes only the new administrator's Microsoft Entra object ID.
