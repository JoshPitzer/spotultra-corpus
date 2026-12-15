---
plane: PowerBI
spotultra_id: "37"
operation_id: Groups_RestoreDeletedGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/restore
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/restore
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

## 1. Reversing an accidental workspace deletion

A team reports that their workspace was deleted by mistake and needs it back along with its contents. A tenant administrator, knowing the deleted workspace's ID, supplies the original workspace name and the intended owner's email address to restore it.

## 2. Restoring a workspace under new ownership

A workspace was deleted while its original owner was leaving the organization, and the workspace should come back under a new owner's name. This operation restores the workspace with `emailAddress` set to the new owner and `name` set to reflect the change.

## 3. Bringing back a workspace identified during a deleted-workspace review

During a tenant-wide review of deleted workspaces, an administrator decides a particular one should be reinstated rather than left deleted. The administrator uses the deleted workspace’s ID in the path and supplies the workspace name and owner email in the body.
