---
plane: Fabric
spotultra_id: "358"
operation_id: OneLakeDataAccessSecurity_GetDataAccessRole
capability: user-access/item-data-access-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

## 1. Confirming what a specific role grants

A support engineer is investigating why a user can or cannot see certain rows in a table and already knows which named role that user belongs to. Retrieving that one role's details shows exactly which decision rules and row/column constraints apply to it.

## 2. Checking a role before editing it

A data owner wants to change the membership of an existing role but first wants to see its current decision rules so the update doesn't accidentally alter permissions that should stay the same. Getting the role by name returns its exact current definition.

## 3. Reading a role's ETag before a conditional update

An automation script needs to update a role only if it hasn't changed since the script last read it. Getting the role by name returns its current `ETag`, which the script then supplies on the update call to make the change conditional.
