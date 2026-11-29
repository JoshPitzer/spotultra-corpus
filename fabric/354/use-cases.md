---
plane: Fabric
spotultra_id: "354"
operation_id: OneLakeDataAccessSecurity_ListDataAccessRoles
capability: user-access/item-data-access-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

## 1. Reviewing data-level security before a change

A data owner is about to change who can see certain tables in a lakehouse and wants to see exactly which OneLake data access roles are currently defined on that item — their permission rules, constraints, and members — before deciding what to add or modify.

## 2. Auditing item-level data security

A security reviewer is compiling an inventory of which Fabric items in the tenant have fine-grained OneLake data access roles in place, and for each item wants the complete current list of roles, including their row- and column-level constraints, as part of a compliance review.

## 3. Confirming a role change landed

An administrator recently created or updated a data access role on an item and wants to confirm the change took effect by listing the item's roles again and checking that the expected role, with its updated decision rules, now appears in the results.
