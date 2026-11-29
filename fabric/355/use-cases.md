---
plane: Fabric
spotultra_id: "355"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole
capability: user-access/item-data-access-roles/create-or-update-single
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles?preview=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

## 1. Granting a new team read access to specific tables

A lakehouse owner needs to give a new analytics team read access to a subset of tables without disturbing the roles already granted to other teams. Creating a single named role with decision rules scoped to those tables and members set to the new team's Microsoft Entra group adds exactly that access, leaving every other existing role untouched.

## 2. Tightening an existing role's row-level security

A data owner realizes an existing role's row-level constraint is too permissive and needs to narrow the T-SQL predicate that filters which rows its members can see. Upserting the role by name with the corrected `decisionRules` and constraints updates just that one role.

## 3. Safely adding a role without silently overwriting a conflict

An administrator is scripting the creation of a role and wants the call to fail loudly rather than silently replace an existing role with the same name if one already exists. Setting `dataAccessRoleConflictPolicy=Abort` on the call achieves that, while `Overwrite` is used when replacing an existing role by name is exactly the intent.
