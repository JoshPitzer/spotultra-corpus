---
plane: Fabric
spotultra_id: "357"
operation_id: OneLakeDataAccessSecurity_DeleteDataAccessRole
capability: user-access/item-data-access-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

## 1. Removing access for a decommissioned team

A team that previously had a dedicated data access role on a lakehouse has been disbanded, and its role is no longer needed. Deleting the role by name removes the access it granted without disturbing any other team's role on the same item.

## 2. Cleaning up a duplicate or mistakenly created role

An administrator notices that a role was created with a typo in its name or duplicated by mistake. Deleting the incorrectly named role removes it cleanly so a corrected version can be created in its place.

## 3. Retiring an outdated row-level security policy

A role that implemented a row-level security constraint for a now-discontinued business rule is no longer relevant. Deleting that single named role removes the outdated policy while leaving the item's other, still-relevant roles untouched.
